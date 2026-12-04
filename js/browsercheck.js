import {getModalUpdateNoticeHtml, getSiteUpdateRevision} from "./site-updates.js";

window.addEventListener("DOMContentLoaded", () => {
	if (typeof [].flat === "function") return;

	document.body.classList.add("edge__body");

	const btnClose = document.createElement("button");
	btnClose.className = "ve-btn ve-btn-danger edge__btn-close";
	btnClose.innerHTML = `<span class="glyphicon glyphicon-remove"></span>`;
	btnClose.addEventListener("click", () => {
		eleOverlay.remove();
		document.body.classList.remove("edge__body");
	});

	const eleOverlay = document.createElement("div");
	eleOverlay.className = "ve-flex-col ve-flex-vh-center edge__overlay";
	eleOverlay.innerHTML = `<div class="ve-flex-col ve-flex-vh-center">
		<div class="edge__title ve-mb-2">请更新浏览器</div>
		<div><i>您使用的浏览器版本过旧或不受支持。<br>
		5etools 推荐使用最新版 <a href="https://www.google.com/chrome/" class="edge__link">Chrome</a> 或 <a href="https://www.mozilla.org/firefox/" class="edge__link">Firefox</a>。</i></div>
	</div>`;

	eleOverlay.prepend(btnClose);

	document.body.appendChild(eleOverlay);
});

window.addEventListener("load", () => {
	void (async () => {
		const storageKey = "browserNoticeVersion";
		const noticeVersion = `${VERSION_NUMBER}-${getSiteUpdateRevision()}`;
		const savedNoticeVersion = await StorageUtil.pGet(storageKey) || await StorageUtil.pGetForPage(storageKey);
		if (savedNoticeVersion === noticeVersion) {
			// Migrate the previous page-scoped value to the site-wide key.
			await StorageUtil.pSet(storageKey, noticeVersion);
			return;
		}

		const {eleModal, eleModalInner, eleModalFooter, doClose} = await UiUtil.pGetShowModal({
			title: "更新提示",
			isHeaderBorder: true,
			hasFooter: true,
			cbClose: () => document.body.classList.remove("browsercheck__active"),
		});
		document.body.classList.add("browsercheck__active");
		eleModal.classList.add("browsercheck__modal");

		veT(eleModalInner)`
			${getModalUpdateNoticeHtml()}
			<section class="browsercheck__content browsercheck__section">
				<div class="browsercheck__icon"><span class="glyphicon glyphicon-info-sign"></span></div>
				<div class="browsercheck__copy">
					<p class="browsercheck__title">如果您遇到内容无法显示的问题</p>
					<p class="browsercheck__description">自 12 月 2 日更新起，部分用户可能无法查看内容详情。请将浏览器更新至最新版本，或使用以下浏览器访问：</p>
					<div class="browsercheck__links">
						<a href="https://www.google.com/chrome/" target="_blank" rel="noopener noreferrer">Chrome <span class="glyphicon glyphicon-new-window"></span></a>
						<a href="https://www.mozilla.org/firefox/" target="_blank" rel="noopener noreferrer">Firefox <span class="glyphicon glyphicon-new-window"></span></a>
						<a href="https://viayoo.com/zh-cn/" target="_blank" rel="noopener noreferrer">Via(手机浏览器) <span class="glyphicon glyphicon-new-window"></span></a>
					</div>
				</div>
			</section>
		`;

		veE({
			tag: "button",
			clazz: "ve-btn ve-btn-primary",
			txt: "我已知晓，此版本不再提示",
			click: async () => {
				await StorageUtil.pSet(storageKey, noticeVersion);
				doClose();
			},
		}).vee.appendTo(eleModalFooter);
	})();

	if (!navigator.userAgent.includes("FoundryVirtualTabletop")) return;

	const btnGoBack = veT`<button class="ve-btn ve-btn-default ve-btn-xxs">返回</button>`
		.vee.onn("click", () => {
			history.back();
		});

	JqueryUtil.doToast({
		content: veT`<div>您正在使用 Foundry 应用程序！部分模组功能可能无法使用或运行异常。建议改用<a href="https://foundryvtt.com/article/installation/#dedicated">独立或无界面服务器</a>，并通过浏览器连接。您也可以点击${btnGoBack}。</div>`
			.vee.onn("click", evt => {
				evt.stopPropagation();
			}),
		type: "warning",
		isAutoHide: false,
	});
});

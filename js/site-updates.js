export const SITE_UPDATE = {
	date: "2026.12.16",
	content: [
		"搬运校对模组：{@adventure 耀光城之旅|JttRC}",
		"修复搜索框中部分条目仍显示英文名的BUG。",
		"修复筛选项中Legacy被翻译成\"传奇\"的错误，改为\"旧版(5e)\"。"
	],
};

export const getSiteUpdateRevision = () => {
	const serialized = JSON.stringify(SITE_UPDATE);
	let hash = 0;
	for (let i = 0; i < serialized.length; ++i) {
		hash = (Math.imul(hash, 31) + serialized.charCodeAt(i)) | 0;
	}
	return (hash >>> 0).toString(36);
};

const getRenderedUpdateContent = () => {
	const renderer = Renderer.get();
	return SITE_UPDATE.content.map(entry => renderer.render(entry));
};

export const getHomeUpdateNoticeHtml = () => `
	<h3 class="home__update-heading">${VERSION_NUMBER} · ${SITE_UPDATE.date}：<br>
		${getRenderedUpdateContent().join("。<br>")}
	</h3>
`;

export const getModalUpdateNoticeHtml = () => `
	<section class="browsercheck__content browsercheck__section">
		<div class="browsercheck__icon"><span class="glyphicon glyphicon-book"></span></div>
		<div class="browsercheck__copy">
			<p class="browsercheck__title">站点更新 <span class="browsercheck__date">${VERSION_NUMBER} · ${SITE_UPDATE.date}</span></p>
			<ul class="browsercheck__update-list">
				${getRenderedUpdateContent().map(entry => `<li>${entry}</li>`).join("")}
			</ul>
			<a class="browsercheck__changelog" href="/changelog.html">查看全部更新日志 <span class="glyphicon glyphicon-chevron-right"></span></a>
		</div>
	</section>
`;

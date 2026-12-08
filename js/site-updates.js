export const SITE_UPDATE = {
	date: "2026.12.08",
	content: [
		"【官方电子扩展】{@filter 错位怪物卷二|bestiary|source=mismv2}（搬运自{@link 果园|https://www.goddessfantasy.net/bbs/index.php?topic=175522.0}）",
		"增加对旧浏览器内核的兼容性改造。",
		"修复怪物图鉴的免疫文本的鼠标悬浮框消失的问题。"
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

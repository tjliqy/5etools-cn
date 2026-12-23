export const SITE_UPDATE = {
	date: "2026.12.23",
	content: [
		"搬运校对{@adventure 湮灭之墓|TOA}、{@adventure 龟人扩充包|TTP}",
		"AI翻译《NERDS恢复和谐系列》",
		"更新站内{@link 术语表|https://5e.kiwee.top/terms.html}",
		"感谢{@link 译骰书馆公益中转站|https://trpg.fenpei.art}对本站的大力支持！"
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

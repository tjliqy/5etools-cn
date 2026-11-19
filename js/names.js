import {TableListPage} from "./tablepage.js";

class NamesPage extends TableListPage {
	constructor () {
		super({
			dataSource: DataUtil.namez.loadJSON.bind(DataUtil.namez),

			dataProps: ["name"],

			bookViewOptions: {
				nameSingular: "表格",
				namePlural: "表格",
				pageTitle: "名字书籍视图",
			},
		});
	}

	_getHeaderId (ent) {
		return UrlUtil.encodeForHash([ent.name, ent.source]);
	}

	_getDisplayName (ent) {
		return Renderer.namez.getDisplayName(ent);
	}

	_getRenderedTable (ent) {
		return RenderNames.getRenderedNameTable(ent);
	}
}

const namesPage = new NamesPage();
window.addEventListener("load", () => namesPage.pOnLoad());

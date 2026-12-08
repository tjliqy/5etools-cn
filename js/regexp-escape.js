"use strict";

// RegExp.escape is only available in newer browsers (Baseline 2025).
// Provide the standard escaping behavior for older clients.
if (!RegExp.escape) {
	Object.defineProperty(RegExp, "escape", {
		configurable: true,
		writable: true,
		value (string) {
			if (typeof string !== "string") throw new TypeError("RegExp.escape requires a string");

			const out = [];
			const reSyntax = "^$\\.*+?()[]{}|/";
			const rePunctuator = ",-=<>#&!%:;@~'\"`";
			const whitespace = new Set([0x00A0, 0x1680, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000, 0xFEFF]);
			const toHex = (code, len = 2) => code.toString(16).padStart(len, "0");

			for (let i = 0; i < string.length; ++i) {
				const char = string[i];
				const code = string.charCodeAt(i);

				if (i === 0 && /[0-9A-Za-z]/.test(char)) {
					out.push(`\\x${toHex(code)}`);
					continue;
				}

				if (reSyntax.includes(char)) {
					out.push(`\\${char}`);
					continue;
				}

				if (rePunctuator.includes(char)) {
					out.push(`\\x${toHex(code)}`);
					continue;
				}

				const escapedControl = {0x0C: "\\f", 0x0A: "\\n", 0x0D: "\\r", 0x09: "\\t", 0x0B: "\\v"}[code];
				if (escapedControl) {
					out.push(escapedControl);
					continue;
				}

				if (code === 0x20) {
					out.push("\\x20");
					continue;
				}

				if (whitespace.has(code) || (code >= 0x2000 && code <= 0x200A)) {
					out.push(`\\u${toHex(code, 4)}`);
					continue;
				}

				if (code >= 0xD800 && code <= 0xDFFF) {
					const nextCode = string.charCodeAt(i + 1);
					if (code <= 0xDBFF && nextCode >= 0xDC00 && nextCode <= 0xDFFF) {
						out.push(char, string[++i]);
					} else {
						out.push(`\\u${toHex(code, 4)}`);
					}
					continue;
				}

				out.push(char);
			}

			return out.join("");
		},
	});
}

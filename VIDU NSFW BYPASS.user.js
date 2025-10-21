// ==UserScript==
// @name         VIDU NSFW BYPASS
// @namespace    http://tampermonkey.net/
// @version      2025-09-15
// @description  try to take over the world!
// @author       You
// @match        https://www.vidu.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=vidu.com
// @grant        none
// ==/UserScript==


(function() {
    'use strict';

    let lastUrl = location.href;

    function transformarImagem(img) {
        if (!img || img.dataset.processed) return;
        if (img.src.includes("https://vidu.cf.vidu.studio/infer/tasks/")) {
            const parts = img.src.split('input/');
            const base = parts[0];
            const newHref = base + 'creation-02/watermarked.mp4';

            const link = document.createElement('a');
            link.href = newHref;
            link.target = "_blank";

            img.replaceWith(link);
            link.appendChild(img);

            img.dataset.processed = "true";
        }
    }

    function transformarTodas() {
        const divs = document.querySelectorAll('div[data-index]');
        divs.forEach(div => {
            const img = div.querySelector('img');
            transformarImagem(img);
        });
    }

    // observa alterações no DOM
    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) {
                    if (node.matches('div[data-index]')) {
                        transformarImagem(node.querySelector('img'));
                    } else {
                        node.querySelectorAll('div[data-index] img').forEach(transformarImagem);
                    }
                }
            });
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // função para checar mudança de URL (SPA)
    setInterval(() => {
        if (location.href !== lastUrl) {
            lastUrl = location.href;
            // reseta processamento para as novas imagens
            document.querySelectorAll('img[data-processed="true"]').forEach(img => delete img.dataset.processed);
            transformarTodas();
        }
    }, 500);

    // roda inicialmente
    transformarTodas();

})();
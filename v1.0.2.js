// ==UserScript==
// @name         Competitive Companion for Vjudge
// @namespace    http://tampermonkey.net/
// @version      1.0.2
// @description  从Vjudge上爬取样例数据，仅保证Sublime Text的FastOlympicCodingHook能正确获取被爬取的数据
// @author       You
// @match        *://vjudge.net/*
// @grant        GM_xmlhttpRequest
// @require      *://vjudge.net/*
// @license      MIT
// ==/UserScript==

function select(){
    let a = [];
    let tables = document.querySelectorAll("#frame-description");
    if (!tables.length)
        tables = document.querySelectorAll("#frame-description-container > iframe");
    let DOCUMENT = tables[tables.length - 1].contentDocument;
    tables.forEach((elem) => {
        if (elem.style.display != "none")
            DOCUMENT = elem.contentDocument;
    });
    tables = DOCUMENT.querySelectorAll(".vjudge_sample");
    tables.forEach((elem) => {
        elem.querySelectorAll("tbody").forEach((element) => {
            let input = ``,output = ``,vis = 0;
            element.querySelectorAll("pre").forEach((elem2) => {
                if (vis)
                    output = elem2.innerHTML;
                else
                    input = elem2.innerHTML,vis = 1;
            });
            const json = {
                "input": input,
                "output": output
            };
            a.push(json);
        });
    });
    const testData = {
        "tests": a
    };
/*    a.forEach((elem) => {
        alert(elem.input),alert(elem.output);
    });*/

    GM_xmlhttpRequest({
        method: "POST",
        url: "http://localhost:12345",
        headers: {
            "Content-Type": "application/json"
        },
        data: JSON.stringify(testData),
        onload: function(response) {
            console.log("Data sent successfully:", response);
        },
        onerror: function(error) {
            console.error("Error sending data:", error);
        }
    });
}//*/

function main(){
    document.querySelectorAll("#navbarResponsive > ul.navbar-nav.top-nav-primary").forEach((element) => {
        const elem = document.createElement("li");
        elem.removeEventListener("click", select);
        elem.className = "nav-item";
        elem.innerHTML = `<a class="nav-link">爬取样例</a>`;
        elem.style.userSelect = "none";
        elem.addEventListener("click", select);
        element.append(elem);
    });
}

main();

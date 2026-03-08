document.getElementById("addBtn").addEventListener("click", function () {

    let site = document.getElementById("siteInput").value;
    

    chrome.storage.local.get(["blockedSites"], function(result){

        let sites = result.blockedSites || [];

        sites.push(site);

        chrome.storage.local.set({blockedSites: sites}, function(){

            document.getElementById("message").textContent = "Site added!";
             let websites_listEl=document.getElementById("websites_list");
    let list_el=document.createElement("li");
    list_el.textContent=site;
    websites_listEl.appendChild(list_el);

        });

    });
   
});


document.getElementById("startTimer").addEventListener("click", function(){

    let minutes = document.getElementById("timerInput").value;

    let endTime = Date.now() + minutes * 60000;

    chrome.storage.local.set({focusEndTime: endTime}, function(){

        document.getElementById("message").textContent = "Timer started!";
    });

});
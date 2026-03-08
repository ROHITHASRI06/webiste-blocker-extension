chrome.storage.local.get(["blockedSites", "focusEndTime"], function(result) {

    let sites = result.blockedSites || [];
    let endTime = result.focusEndTime || 0;
    let currentSite = window.location.hostname;

    if (Date.now() < endTime) {

        sites.forEach(function(site){

            if(currentSite.includes(site)){

                document.body.innerHTML = `
                <div id="blockPage" style="
                display:flex;
                flex-direction:column;
                justify-content:center;
                align-items:center;
                height:100vh;
                font-family:Arial;
                background:#f8d7da;
                text-align:center;
                ">

                <h1 style="color:red;font-size:40px;">🚫 Website Blocked</h1>

                <p style="font-size:20px;">Focus time remaining:</p>

                <h2 id="timer" style="font-size:30px;color:black;"></h2>

                </div>
                `;

                startTimer(endTime);

            }

        });

    }

});


function startTimer(endTime){

    function updateTimer(){

        let remaining = endTime - Date.now();

        if(remaining <= 0){
            location.reload();
            return;
        }

        let minutes = Math.floor(remaining / 60000);
        let seconds = Math.floor((remaining % 60000) / 1000);

        document.getElementById("timer").textContent =
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

    }

    updateTimer();
    setInterval(updateTimer, 1000);
}
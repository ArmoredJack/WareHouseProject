const URL = "/subcategories"


document.getElementById("create-form").addEventListener("submit", async (e) =>{
    e.preventDefault();
    const payload = {
        description: e.target.subcategory.value
    };
    console.log(payload.description);
    const res = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if(res.ok){
        console.log("Success!");
        const c= document.getElementById("results");
        c.innerText = "Success!";
        c.style="display: block; color: green";
        setTimeout(function(){c.innerHTML = ""; c.style = "display : none"},3000);
    }
    else{
        const body = await res.json();
        console.log("error: ", body);
        const c= document.getElementById("results");
        c.innerText = "Error: "+ body.msg;
        c.style="display: block; color: red";
        setTimeout(function(){c.innerHTML = ""; c.style = "display : none"},3000);
    }
})
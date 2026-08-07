const URL = "/login"


document.getElementById("login-form").addEventListener("submit", async (e) =>{
    console.log("pressed");
    e.preventDefault();
    const payload = {
        username: e.target.username.value,
        password : e.target.password.value
    };
    const res = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if(res.ok){
        const body = await res.json();
        console.log("Success! Token: ", body.token);
        window.location.replace('/');
        /*const c= document.getElementById("results");
        c.innerText = "Success!";
        c.style="display: block; color: green";
        setTimeout(function(){c.innerHTML = ""; c.style = "display : none"},3000);*/
    }
    else{
        const body = await res.json();
        console.log("error: ", body);
        /*const c= document.getElementById("results");
        c.innerText = "Error: "+ body.msg;
        c.style="display: block; color: red";
        setTimeout(function(){c.innerHTML = ""; c.style = "display : none"},3000);*/
    }
})
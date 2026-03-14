const API = "http://localhost:5000/api/journal";

async function save() {

  const userId = document.getElementById("userId").value;
  const ambience = document.getElementById("ambience").value;
  const text = document.getElementById("text").value;

  await fetch(API,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({userId,ambience,text})
  });

  alert("Entry saved");

}

async function analyze(){

  const text = document.getElementById("text").value;

  const res = await fetch(API+"/analyze",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({text})
  });

  const data = await res.json();

  document.getElementById("result").innerHTML =
  "Emotion: " + data.emotion + "<br>" +
  "Summary: " + data.summary;

}
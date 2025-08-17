

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res .json())
  .then((data) => console.log(data));

  const data ={
    title:"this is title",
    body:"this is post body",
    userid:5
  }

  fetch("https://jsonplaceholder.typicode.com/users", {
    method:"POST",
    body:JSON.stringify(data),
    headers:{
        "Content-type":"application/json"
    }
  })
  .then(res => res.json())
 . then(data => console.log(data))
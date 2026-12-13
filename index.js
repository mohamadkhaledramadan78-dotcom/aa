fetch('https://countries.dev/countries')
  .then(response => response.json())
  .then(json => {
    json.forEach(countrie => {
        
        
 let name=document.createElement("button");
        name.innerHTML=countrie.name;
      document.body.appendChild(name);

 let img=  document.createElement("img");
         img.src=countrie.flags.png;
        document.body.appendChild(img);

         let population=document.createElement("div");
       population.innerHTML=countrie.population;
         document.body.appendChild(population);
        

 console.log(countrie.name);
         console.log(countrie.flags.png);
        console.log(countrie.population);

       

       



    });  
  })
  
// let select= document.createElement("option");
    //    select.innerHTML=countrie.name;
    //    document.getElementById("mhd").appendChild(select);





 const inputjaboticaba = document.getElementById("jaboticaba")

 const r = document.getElementById("regiao")

 const c = document.getElementById("localidade")
 const d = document.getElementById("ddd")


 
 
 
 
 async function buscar() {


    const response = await fetch(`https://viacep.com.br/ws/${inputjaboticaba.value}/json/`)

   let endereco = await response.json()

   r.value = endereco.regiao

   c.value = endereco.localidade

   d.value = endereco.ddd


    
} 



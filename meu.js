 const inputjaboticaba = Document.getelementbyid("jaboticaba")
 
 
 
 async function buscar() {
    const response = await fetch(`https://viacep.com.br/ws/${inputjaboticaba.value}/json/`)

   let endereco = await response.json()

    console.log(endereco)

    console.log(inputjaboticaba.value)
} 



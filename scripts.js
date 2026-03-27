




























let botao = document.querySelector(".botao-gerar")
let endereco = "https://api.groq.com/openai/v1/chat/completions"




async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "Você é uma IA que cria códigos HTML e CSS exatamente como o usuário pede, respondendo apenas com código puro,. Além disso, você também atua como um assistente virtual, podendo responder perguntas e ajudar o usuário quando solicitado."
                },
                {
                    role: "user",
                    content: textoUsuario
                }
            ]
        })
    })

    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
    
blocoCodigo.textContent = resultado 
resultadoCodigo.srcdoc = resultado


}


botao.addEventListener("click", gerarCodigo)



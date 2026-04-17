const API_URL = "https://cadastro-alunos-api.onrender.com/alunos";
 
 
document.addEventListener("DOMContentLoaded", listarAlunos);
 
 
async function listarAlunos() {
    try {
        const response = await fetch(API_URL);
        const alunos = await response.json();
       
        const corpoTabela = document.getElementById("tabela-alunos");
        corpoTabela.innerHTML = "";
 
        alunos.forEach(aluno => {
            corpoTabela.innerHTML += `
                <tr>
                    <td>${aluno.id}</td>
                    <td>${aluno.nome}</td>
                    <td>${aluno.idade}</td>
                    <td>${aluno.nota}</td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Erro ao carregar a lista:", error);
    }
}
 
 
async function cadastrarAluno() {
 
    const nome = document.getElementById("nome").value;
    const idade = parseInt(document.getElementById("idade").value);
    const nota = parseFloat(document.getElementById("nota").value);
 
   
    const dadosAluno = {
        nome: nome,
        idade: idade,
        nota: nota
    };
 
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosAluno)
        });
 
        if (response.ok) {
            alert("Sucesso! Aluno cadastrado.");
            listarAlunos();
            limparFormulario();
        } else {
            alert("Erro ao cadastrar. Verifique os dados.");
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
    }
}
 
function limparFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("nota").value = "";
}
 
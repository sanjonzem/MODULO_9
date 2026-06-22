const endpoint = 'https://crudcrud.com/api/a6e8332cae9c4726b789d3708ea6e09c/clientes'

// LISTAR
function listarClientes() {
    fetch(endpoint)
        .then(response => response.json())
        .then(clientes => {
            const lista = document.getElementById('lista-clientes')
            lista.innerHTML = ''

            clientes.forEach(cliente => {
                const item = document.createElement('li')

                item.innerHTML = `
                    <div class="info-cliente">
                        <span>${cliente.nome}</span>
                        <small>${cliente.email}</small>
                    </div>
                    <button 
                        class="btn-excluir" 
                        onclick="excluirCliente('${cliente._id}')">
                        Excluir
                    </button>
                `
                lista.appendChild(item)
            })
        })
        .catch(erro => console.log('Erro ao listar clientes:', erro))
}

// CADASTRAR
function cadastrarCliente() {
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value

    if (nome === '' || email === '') {
        alert('Preencha todos os campos!')
        return
    }

    const novoCliente = { nome, email }

    fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoCliente)
    })
        .then(response => response.json())
        .then(() => {
            document.getElementById('nome').value = ''
            document.getElementById('email').value = ''
            listarClientes()
        })
        .catch(erro => console.log('Erro ao cadastrar cliente:', erro))
}

// EXCLUIR
function excluirCliente(id) {
    fetch(`${endpoint}/${id}`, {
        method: 'DELETE'
    })
        .then(() => listarClientes())
        .catch(erro => console.log('Erro ao excluir cliente:', erro))
}

// INICIALIZAR
document.getElementById('btn-cadastrar')
    .addEventListener('click', cadastrarCliente)

listarClientes()

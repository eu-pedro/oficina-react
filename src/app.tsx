import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import "./app.css";

// formas de exportar componente
// 1 - export default
// 2 - named export

//type number = 0004 -> 04
// string -> "000.424.424-54"

// onSubmit -> quando um formulário é "submitado"
// todos os eventos, eles recebem uma função

// todos as funções que envolvem manipulação do usuário, iniciamos o nome
// da função com "handle"

// "handle" => "manipulador"

// sempre evitar usar o tipo "any"
// prever erros em desenvolvimento

// estado -> são variáveis que o react monitora.
// name -> setName (String => "")
// email -> setEmail
// cpf -> setCpf
// valor -> setValor (Number => 0)

// iniciar o estado com valor padrão

// criar um formulário para envio de nome e email

// criar formulário [x]
// criar o evento de submit do formulário [x]
// criar o estado referente aos valores do campo do formulário [x]
// pegar os valores do formulário e alterar para o estado []
// onChange, ao alterar o valor do input, eu quero mudar o estado
// mostrar os valores no console
// mandar uma mensagem no wpp com o nome e o email que foi digitado no formulário

// JAVASCRIPT + (HTML)

// compação:
// == (valor)
// === (valor e o tipo)

interface PostProps {
  id: number
  body: string
}

export function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // criar estado para pegar todos os posts da API
  const [posts, setPosts] = useState<PostProps[]>([]);

  // hooks (funções próprias do REACT)

  useEffect(() => {
    console.log("Executou");

    const fetchPosts = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      // transformar em um OBJETO que o javascript consiga entender e manipular.

      const result = await response.json();

      setPosts(result);

      console.log(result);
    };

    fetchPosts();
  }, []);

  function handleSubmitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // adicionar verificação, para ver se está vazio.
    if (name === "" && email === "") {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    // template string (string + variável)
    const msg = `Olá, meu nome é ${name} e meu e-mail é ${email}`;
    // 55989
    const url = `https://wa.me/5598984926875?text=${encodeURIComponent(msg)}`;

    window.open(url, "__blank");

    setName("");
    setEmail("");

    console.log("O formulário foi submitado!", name, email);
  }

  function handleChangeName(event: ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
    // 2 - altero o valor da variável "name", para o event.target.value (valor digitado no input)
    setName(event.target.value);
  }

  function handleChangeEmail(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
  }

  return (
    <div>
      <form onSubmit={handleSubmitForm}>
        {name}
        <input
          type="text"
          placeholder="Digite seu nome"
          value={name}
          // 1 -> criando função ao mudar valor do input
          onChange={handleChangeName}
        />

        <input
          type="text"
          placeholder="Digite seu email"
          value={email}
          onChange={handleChangeEmail}
        />

        <button>Enviar</button>
      </form>

      <hr />

      {posts.map((post) => (
        <div>id: {post.id} {post.body}</div>
      ))}
    </div>
  );
}

//[
//     {body: "titulo"},
//
//]
//
//
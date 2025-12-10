const UserDetails = ({ nome, idade, profissao }) => {
  return (
    <div>
      <h3>Nome: {nome}</h3>
      <p>Idade: {idade}</p>
      <p>Profissão: {profissao}</p>
      {idade >= 18 ? (
        <p>Pode tirar carteira de habilitação</p>
      ) : (
        <p>Não pode tirar carteira de habilitação</p>
      )}
    </div>
  );
};

export default UserDetails;

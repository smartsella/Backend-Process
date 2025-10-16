import Props2 from "./Props2";

const Props = () => {
  const user = { name: "sella", age: 21, gender: "male", language: "English" };

  return (
    <>
      <Props2 name={user.name} age={user.age} gender={user.gender} />
    </>
  );
};
export default Props;

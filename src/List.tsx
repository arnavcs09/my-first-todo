//import { userData } from "./UserData";
import { useState } from "react";

function List() {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [userData, setUserData]: any = useState([]);
  const [index, setIndex] = useState(1);
  const handleAdd = (id: number = 0) => {
    //console.log("added", name);
    if (id == 0) {
      setIndex((prev) => prev + 1);
      setUserData([...userData, { id: index, title: name, body: body }]);
      setBody("");
      setName("");
    }else{
      //setUserData(userData.find((val:any) => val.id = id))
     // const index : number = userData.findIndex((val: any) => val.id == id)

     const updateduser = userData.map((i: number , val:any) => {

      console.log('from editing', id, i)
      if(val.id == id){
        return {...val, name: name, body: body}
      }else{
        return val
      }
     })

     console.log(updateduser)

     //setUserData(updateduser)
      //userData[index].name = name
      //userData[index].name = name
      //userData[index].name = setName(name)
      //setUserData([{}])
      //console.log(index)
    }
  };

  const handleDel = (id: any) => {
    console.log(id);
    //setUserData(userData.fil)
    setUserData(userData.filter((val: any) => val.id != id));
  };

  const handleEdit = (id: any) => {
    //console.log(id);
    const user: any = userData.find((val: any) => val.id == id);
    const { title, body } = user;
    // console.log(user)
    setName(title);
    setBody(body);
    //setIndex(id);
    handleAdd(id);
    //setBody(userData.find())
    //setUserData(userData.fil)
    //setUserData(userData.filter((val : any) => val.id != id))
  };
  return (
    <>
      <table>
        <tr>
          <td>Id</td>
          <td>Title</td>
          <td>Description</td>
        </tr>
        {userData.length > 0 &&
          userData.map((user: any) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.title}</td>
              <td>{user.body}</td>
              <td>
                <button onClick={() => handleDel(user.id)}>Del</button>
              </td>
              <td>
                <button onClick={() => handleEdit(user.id)}>Edit</button>
              </td>
            </tr>
          ))}
      </table>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <button onClick={() => handleAdd()}>Add</button>
    </>
  );
}

export default List;

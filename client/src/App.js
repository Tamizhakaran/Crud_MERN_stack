import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API ="http://localhost:4000";

function App() {
  const[people,setPeople]= useState([]);
  const[form,setForm] = useState({name:"",age:"",email:"",department:"",phone:"",year:"",city:""});

  //Form Edit
  const[editid,setEditid] = useState(null);
  const[editform,setEditForm] = useState({name:"",age:"",email:"",department:"",phone:"",year:"",city:""});

  //Read User
  async function load() {
    const res = await axios.get(`${API}/`); //request sent
    setPeople(res.data); //response received
  }
  useEffect(() => {load();}, [])

  //create User
  async function addPerson(e){
    e.preventDefault();
    if(!form.name || !form.age || !form.email || ! form.department || !form.phone || !form.year || !form.city) return alert("Enter name,age,email,department,phone&year");

    const res = await axios.post(`${API}/`,{
      name: form.name,
      age:Number(form.age),
      email: form.email,
      department: form.department,
      phone: Number(form.phone),
      year: Number(form.year),
      city: form.city
    });
    setPeople([...people, res.data]);
    setForm({name:"",age:"",email:"",department:"",phone:"",year:"",city:""});
  }
  //Edit User
  function startEdit(p){
    setEditid(p._id);
    setEditForm({name: p.name, age: Number(p.age), email: p.email, department: p.department, phone: Number(p.phone), year: Number(p.year), city: p.city});
  }

  function cancelEdit(){
    setEditid(null);
  }

  //Save edit Update
  async function saveEdit(id) {
    if(!editform.name || !editform.age)
      return alert("Enter name & age");
    const res = await axios.put(`${API}/${id}`, {
      name: editform.name,
      age: Number(editform.age),
      email: editform.email,
      department: editform.department,
      phone: Number(editform.phone),
      year: Number(editform.year),
      city: editform.city
    });
    setPeople(people.map(p => (p._id === id? res.data : p)));
    setEditid(null);
  }

  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
  }
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students - Add Student</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Age"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />

             <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Year"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              required
            />

             <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter city"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
            />

            <button type="submit" className="btn btn-primary w-100">Create</button>
          </form>
      </div>
      </div>

      {/* Row for List Users */}
      <div className='mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0? (
            <p>No students found</p>
          ): (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>EMAIL</th>
                  <th>DEPARTMENT</th>
                  <th>PHONE</th>
                  <th>YEAR</th>
                  <th>CITY</th>
                  <th style={{width: "200px"}}>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editid === p._id? (
                      <>
                      <td>
                        <input type='text' className='form-control'
                        value={editform.name}
                        onChange={(e) => setEditForm({...editform, name: e.target.value})} />
                      </td>
                      <td>
                        <input type='number' className='form-control'
                        value={editform.age}
                        onChange={(e) => setEditForm({...editform, age: e.target.value})} />
                      </td>
                       <td>
                        <input type='text' className='form-control'
                        value={editform.email}
                        onChange={(e) => setEditForm({...editform, email: e.target.value})} />
                      </td>
                       <td>
                        <input type='text' className='form-control'
                        value={editform.department}
                        onChange={(e) => setEditForm({...editform, department: e.target.value})} />
                      </td>
                       <td>
                        <input type='number' className='form-control'
                        value={editform.phone}
                        onChange={(e) => setEditForm({...editform, phone: e.target.value})} />
                      </td>
                       <td>
                        <input type='number' className='form-control'
                        value={editform.year}
                        onChange={(e) => setEditForm({...editform, year: e.target.value})} />
                      </td>
                       <td>
                        <input type='text' className='form-control'
                        value={editform.city}
                        onChange={(e) => setEditForm({...editform, city: e.target.value})} />
                      </td>
                      <td>
                        <button className='btn btn-success' onClick={() => saveEdit(p._id)}>Save</button>
                        <button className='btn btn-primary' onClick={cancelEdit}>Cancel</button>
                      </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.year}</td>
                        <td>{p.city}</td>
                        <td>
                         <button className='btn btn-warning' onClick={() => startEdit(p)}>Edit</button>
                         <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>
                       </td>
                      </>
                    )}
                  </tr>
                )
                )}
              </tbody>
            </table>
          )}

        </div>

      </div>
      
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import { mockData } from "../Data/mockData";

function DashBoard(){
    // console.log(new Date(Date.now()).toLocaleDateString());
    const [inputData, setInputData] = useState({
      id: Date.now(),
      date: Date.now(),
      amount: "",
      category: "",
      type: "",
    });
    
    const [data,setData]=useState(mockData)
    const [filterData,setFilterData]=useState(data)
    const [role,setRole]=useState("viewer")

    // salary
        const Salary = data
          .filter((val) => val.type === "income")
          .reduce((acc, val) => acc + Number(val.amount), 0);
// expences
        const Expences = data
          .filter((val) => val.type === "expense")
          .reduce((acc, val) => acc + Number(val.amount), 0);


        let insightVal = 0
        let insightCategory="";
          data.forEach((val)=>{
            if(val.type!=="income"){
                if (insightVal < val.amount) {
                  insightVal=val.amount
                  insightCategory=val.category;
                }
            }
          })

        //   search by category
         function serach(e){
            setFilterData(
              data.filter((val) =>
                val.category.toLowerCase().includes(e.target.value || ""),
              ),
            );
         }
        //  adding data
        function addData(){
            const newdata = inputData;
            // checking empty value
            if(!inputData.amount || !inputData.category ||!inputData.type){
                alert("Enter the data")
                return
            }
        // checking type
            if (inputData.type !== "income" &&inputData.type !== "expense") {
              alert("Enter correct type");
              return;
            }
            setData((val)=>[...val,newdata])
            setFilterData((val)=>[...val,newdata])
            setInputData({
              id: Date.now(),
              date: new Date(Date.now()).toLocaleDateString(),
              amount: "",
              category: "",
              type: "",
            });
            // console.log(inputData)
        }
        
        // handling input
         function handleChange(e) {
           const name = e.target.name;
           const val = e.target.value;
           setInputData((prev) => ({
             ...prev,
             [name]: val,
           }));
         }
        //  sorting
        function sort_date(){
             const sorted = [...filterData].sort((a, b) => a.amount - b.amount);
             setFilterData(sorted);
            // console.log(filterData)
         }
        //  delete data
        function deleteData(id){
            const deleted = [...filterData].filter((val)=>val.id!=id)
            setFilterData(deleted);
            
            // console.log(id)
        }
    return (
      <>
        {/* role */}
        <div className="flex justify-end mb-2">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border p-2 rounded h-12 w-30 bg-amber-400"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* cards */}
        {role != "admin" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 ">
            <section className=" bg-amber-400  border rounded-xl flex p-3 justify-center items-center  ">
              Salary:{Salary}
            </section>
            <section className=" bg-amber-400  border rounded-xl flex p-3 justify-center items-center">
              Available Balance:{Salary - Expences}
            </section>
            <section className=" bg-amber-400  border rounded-xl p-3 flex justify-center items-center">
              Expences:{Expences}
            </section>
          </div>
        ) : (
          <div>
            <input
              name="amount"
              value={inputData.amount}
              onChange={handleChange}
              className="border rounded p-2 m-1"
              type="number"
              placeholder="Amount"
            />
            <input
              name="category"
              value={inputData.category.toLocaleLowerCase()}
              onChange={handleChange}
              className="border rounded p-2 m-1"
              type="text"
              placeholder="Category.."
            />
            <input
              name="type"
              value={inputData.type.toLocaleLowerCase()}
              onChange={handleChange}
              className="border rounded p-2 m-1"
              type="text"
              placeholder="Enter income/expense.."
            />
            <button
              onClick={addData}
              className="border rounded p-2 m-1 bg-amber-400 "
            >
              Add
            </button>
          </div>
        )}

        {/* insights */}
        <div className="grid grid-cols-1 mt-2">
          <div className=" bg-amber-400 h- border rounded-xl flex md:w-[50%] p-3  justify-center items-center">
            Highest spending category: {`${insightCategory}(${insightVal})`}
          </div>
        </div>

        {/* search button */}
        <div>
          <input
            onChange={serach}
            className="border rounded mt-3 p-2 text-xl"
            type="text"
            placeholder="Search by Category..."
          />
          <button
            className="border rounded mt-3 p-2 mx-3 text-xl cursor-pointer hover:bg-amber-400"
            onClick={sort_date}
          >
            Sort
          </button>
        </div>
        {/* Expenses table */}

        <table className="w-full mt-10">
          <thead>
            <tr className="text-left border-b">
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              <th className=" text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {filterData.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  No data found
                </td>
              </tr>
            ) : (
              filterData.map((t) => (
                <tr key={t.id} className="border-b">
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td>₹{t.amount}</td>
                  <td>{t.category}</td>
                  <td>{t.type}</td>
                  <td onClick={()=>deleteData(t.id)} className=" text-center cursor-pointer">X</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </>
    );
}

export default DashBoard
import { useState } from "react";
import PageList from "../../components/Author/PageList";
import PageEditor from "../../components/Author/PageEditor";
export default function ManagePages(){
    const[pages,setPages]= useState([])
    const[selectedPage,setSelectedPage] = useState(null)

//add new page

const handleAddPage =()=>{
    const newPage ={id:Date.now(),content:""};
    setPages([...pages,newPage]);
    setSelectedPage(newPage)
}

//save page content
const handleSavePage=(id,updatedContent)=>{
    setPages(
        pages.map((p)=>(p.id === id?{...p,content:updatedContent}:p))
    )
    alert("page saved!!")
}

//delete page
const handleDeletePage =(id)=>{
if(window.confirm("are you sure you want to delete this page?")){
    setPages(pages.filter((p)=>p.id !== id));
    setSelectedPage(null)
}
}


  // Move up/down
  const handleReorder = (index, direction) => {
    const newList = [...pages];
    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= pages.length) return;

    [newList[index], newList[newIndex]] = [newList[newIndex], newList[index]];
    setPages(newList);
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <PageList
        pages={pages}
        onSelect={setSelectedPage}
        onDelete={handleDeletePage}
        onReorder={handleReorder}
      />

      <div style={{ flex: 1 }}>
        <button onClick={handleAddPage}>Add New Page</button>

        {selectedPage ? (
          <PageEditor page={selectedPage} onSave={handleSavePage} />
        ) : (
          <p>Select a page to edit</p>
        )}
      </div>
    </div>
  );





}
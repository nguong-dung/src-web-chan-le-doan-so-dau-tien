// tạo các nút server
function TabButton({ children, onSelect }) {
  return (
    // prettier-ignore
    <div className="btn btn-outline-secondary m-1" style={{ width: "145px" }} onClick = {onSelect}> {children} </div>
  );
}

export default TabButton;

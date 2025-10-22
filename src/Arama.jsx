function Arama({aramaMetni,onSearch}){
const handleChange=(event)=>{
  onSearch(event);
}
return(
<>
  <label htmlFor="arama">Ara:</label>
      <input type="text" id="arama" onChange={handleChange} value={aramaMetni}/>
</>
)

}
export default Arama;
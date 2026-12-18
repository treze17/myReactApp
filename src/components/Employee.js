import EditEmployee from "./EditEmployee"

function Employee(props){
    return (
 <div className="min-w-[350px] max-w-[350px] flex flex-col bg-white gap-2 m-2 p-8 rounded-xl border-solid shadow-xl sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...">
  <img 
  className="object-cover h-[100px] w-[100px] mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0"
   src={props.img} alt="woman's face"
   />

  <div class="space-y-2 text-center sm:text-left">
    <div className="space-y-0.5">
      <p className="text-lg font-semibold text-black">{props.name}</p>
      <p className="font-medium text-gray-500">{props.role}</p>
    </div>
   {props.editEmployee}
   
  </div>
</div>
    )
}
export default Employee
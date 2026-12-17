import EditEmployee from "./EditEmployee"

function Employee(props){
    return (
 <div class="min-w-[350px] max-w-[350px] flex flex-col gap-2 m-2 p-8 rounded-xl border-solid shadow-xl sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...">
  <img 
  class="object-cover h-[100px] w-[100px] mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0" src={props.img} alt="woman's face"/>

  <div class="space-y-2 text-center sm:text-left">
    <div class="space-y-0.5">
      <p class="text-lg font-semibold text-black">{props.name}</p>
      <p class="font-medium text-gray-500">{props.role}</p>
    </div>
     <EditEmployee name={props.name} role={props.role}/>
   
  </div>
</div>
    )
}
export default Employee
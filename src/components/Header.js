import { href, NavLink } from "react-router";
export default function Header(props) {
    const navigation = [
        {
            name: 'Employees', href:'/Employees'
        },
        {
            name:'Customers', href:'/Customers'
        },
        {
            name:'Dictionary', href:'/dictionary'
        }
    ]
  return (
    <>
      <nav className="sticky top-0 z-50 w-full h-16 bg-gray-800/95 backdrop-blur-md border-b border-gray-700 px-6 flex items-center justify-between gap-4 shadow-sm">
        {/* Left: Brand & Links */}
        <div className="flex items-center gap-8">
             <NavLink to="/" className="text-xl font-bold text-white tracking-tight">
            easy<span className="text-indigo-400">Retail</span>
          </NavLink>
       {navigation.map((item) => (
            <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => {
                
                return(
                        'no-underline px-3 py-2 rounded-md transition-colors ' + 
                        (isActive 
                            ? "text-gray-300 bg-gray-900 text-white"
                            : "text-gray-300 hover:bg-gray-900 hover:text-indigo-400"
                        )
                ) 
                   
              
                }}
            >
                {item.name}
            </NavLink>
        ))}

         

        </div>


        {/* Right: Search Bar & Profile Image */}
        <div className="flex items-center gap-4">
          {/* Search Input */}
          <div className="relative hidden sm:block">
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="w-48 lg:w-64 pl-9 pr-4 py-1.5 text-sm bg-gray-700 text-white placeholder-gray-400 rounded-full border border-transparent focus:bg-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 focus:outline-none transition-all"
            />
          </div>

          {/* Profile Avatar */}
          <button
            type="button"
            className="relative flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 cursor-pointer"
          >
            <img
              src="https://unsplash.com"
              alt="User profile"
              className="w-9 h-9 rounded-full object-cover text-white border border-gray-600 hover:opacity-90 transition-opacity"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-gray-800 rounded-full"></span>
          </button>
        </div>
      </nav>
      <div className="bg-gray-300">
         <div className="max-w-7xl mx-auto min-h-screen px-2 py-2">{props.children}</div>
      </div>
      
    </>
  );
}

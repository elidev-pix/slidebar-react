import { Search, Bell, MessageSquare, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
      
      <div className="relative w-96">
        <input
          type="text"
          placeholder="Rechercher"
          className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
        />
        <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
      </div>

      
      <div className="flex items-center gap-6">
        <span className="text-green-500 ">Admin</span>
        
        <div className="flex gap-4 text-gray-400">
          <Bell size={20} className="cursor-pointer hover:text-gray-600" />
          <MessageSquare size={20} className="cursor-pointer hover:text-gray-600" />
        </div>

        
        <div className="w-10 h-10 rounded-full border-2 border-green-500 p-0.5">
          <img
            src="" 
            alt="Profil"
            className="w-full h-full rounded-full object-cover"
          />
        </div>

        
        <div className="flex items-center gap-2 border border-green-500 rounded-full px-3 py-1 cursor-pointer">
          <div className="w-5 h-5 rounded-full overflow-hidden">
             <img src="https://www.bing.com/images/search?view=detailV2&ccid=dHv2T5Oj&id=B9A67D5A823DED29F7F1C8E7B30F105ABC8BD131&thid=OIP.dHv2T5OjBJ2Ezlj4t88f0wHaE8&mediaurl=https%3a%2f%2fwww.countryflags.com%2fwp-content%2fuploads%2fburkina-faso-flag-png-large.png&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.747bf64f93a3049d84ce58f8b7cf1fd3%3frik%3dMdGLvFoQD7PnyA%26pid%3dImgRaw%26r%3d0&exph=667&expw=1000&q=drapeau+burkina+faso&FORM=IRPRST&ck=6026C056611B70298C98C01C6DC3DC32&selectedIndex=0&itb=0" alt="Burkina Faso" />
          </div>
          <span className="text-sm text-gray-600">Français</span>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}
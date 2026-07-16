import fixitIcon from "../assets/icons/fixiticon.png"
export function Header() {
    return (
        <header className="bg-[#0F172A]">
            <div className="flex flex-row items-center gap-2">
                <img className="w-15" src={fixitIcon}/>
                <h2 className="text-xl">FixIt</h2>
            </div>
        </header>
    )
}
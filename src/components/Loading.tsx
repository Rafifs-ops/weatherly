function Loading () {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center h-screen bg-white">
            <div className="flex flex-col items-center justify-center space-y-5">
                <img src="/weatherly-logo.png" alt="" className="w-20 h-auto" />
                <span className="h-20 w-20 rounded-full border-3 border-t-blue-400 animate-spin"></span>
            </div>
        </div>
    )
}

export default Loading;
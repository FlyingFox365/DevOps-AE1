export default function Login() {
    return (
        <div className="flex h-screen flex-col items-center justify-center bg-[#f3f2f5]">

            <div className="w-[550px] rounded-xl bg-[#CCCCFF] p-[50px] text-center">
                <div className="mb-5 text-center">
                    
                    <div className="mt-[6px] text-[40px] text-black">
                        Welcome back
                    </div>
                </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[14px]">
                            Your email
                        </label>

                        <input
                            type="email"
                            className="w-full rounded-md border border-[#ccc] bg-white p-[10px]"
                        />
                    </div>

                    <div className="mb-5 text-left">
                        <label className="mb-[6px] block text-[14px]">
                            Your password
                        </label>

                        <input
                            type="password"
                            className="w-full rounded-md border border-[#ccc] bg-white p-[10px]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-[10px] w-full cursor-pointer rounded-md border-0 bg-[#7E7AE6] p-3 text-white"
                    >
                        Login
                    </button>

                    <div className="mt-5 text-[14px]">
                        <a
                            href="/register"
                            className="mt-[6px] block text-black no-underline"
                        >
                            Don't have an account?
                        </a>

                        <a
                            href="/reset"
                            className="mt-[6px] block text-black no-underline"
                        >
                            Forgot password
                        </a>
                    </div>
                </div>
            </div>
    );
}
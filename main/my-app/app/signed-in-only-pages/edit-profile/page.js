import { auth } from "@/auth";
export default async function editProfile() {
      const session = await auth();

      if (!session) {
            return <h1>You are not logged in!</h1>;
      }
      return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#D9D9D9] dark:bg-[#121212] py-10">
                  <p>Edit Profile</p>

                  <p>Email: {session.user.email}</p>

                  <p>Username: {session.user.username}</p>

                  <p>Theme Preference: {session.user.theme}</p>

                  <p>Account Type: {session.user.role}</p>
            </div>
      );
}
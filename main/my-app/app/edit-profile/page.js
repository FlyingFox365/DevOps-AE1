import { auth } from "@/auth";
export default async function editProfile() {
      const session = await auth();

      if (!session) {
            return <h1>You are not logged in!</h1>;
      }
      return (
            <div className="text-black">
                  <p>Edit Profile</p>

                  <p>Email: {session.user.email}</p>

                  <p>Username: {session.user.username}</p>

                  <p>Theme Preference: {session.user.theme}</p>

                  <p>Account Type: {session.user.role}</p>
            </div>
      );
}
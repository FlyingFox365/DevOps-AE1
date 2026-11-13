import { auth } from "@/auth";
export default async function editProfile() {
      const session = await auth();

      if (!session) {
            return <h1>You are not logged in!</h1>;
      }
      return (
            <div className="text-black">
                  <p>Edit Profile</p>

                  <p>Name: {session.user.name}</p>

                  <p>Email: {session.user.email}</p>
            </div>
      );
}
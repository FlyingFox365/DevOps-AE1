import { pool } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return Response.json(
                { error: "Not authenticated" },
                { status: 401 }
            );
        }

        const formData = await request.formData();
        const file = formData.get("image");

        if (!(file instanceof File) || file.size === 0) {
            return Response.json(
                { error: "Image is required" },
                { status: 400 }
            );
        }

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            return Response.json(
                { error: "Only JPEG, PNG and webp images are allowed" },
                { status: 400 }
            );
        }

        if (file.size > 5 * 1024 * 1024) {
            return Response.json(
                { error: "Image must be smaller than 5MB" },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const [result] = await pool.query(`
            UPDATE users
            SET
                profile_picture_data = ?,
                profile_picture_type = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE email = ?
        `, [
            buffer,
            file.type,
            session.user.email
        ]);

        if (result.affectedRows === 0) {
            return Response.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        return Response.json({
            success: true,
            image: `data:${file.type};base64,${buffer.toString("base64")}`
        });

    } catch (err) {
        console.error("Failed to update profile picture:", err);

        return Response.json(
            { error: "Could not update profile picture" },
            { status: 500 }
        );
    }
}
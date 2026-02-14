import GoogleProvider from "next-auth/providers/google";
import connectDB from "@/config/database";
import User from "@/models/Users";

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code"
                }
            }
        })
    ],

    callbacks:{
        // Invoked on successful authentication
        async signIn({ profile }) {
            await connectDB();

            const email = profile?.email;
            if (!email) return false;

            // Check if user exists
            const userExists = await User.findOne({ email });
            if (!userExists) {
                const base =
                    (profile?.name || email.split("@")[0])
                        .toLowerCase()
                        .replace(/\s+/g, "")
                        .replace(/[^a-z0-9_-]/g, "")
                        .slice(0, 20) || `user${Date.now()}`;

                // Ensure unique username
                let username = base;
                let counter = 0;
                while (await User.findOne({ username })) {
                    counter += 1;
                    username = `${base}${counter}`;
                }

                await User.create({
                    email,
                    username,
                    image: profile?.picture,
                });
            }
            return true;
        },
        async session({session}){
            //1. Connect to database
            const user = await User.findOne({email: session.user.email});
            //2. check if user exists in database
            session.user.id = user._id.toString();
            //3. if not, create user in database
            //4. return true or false
            return session;
        }

    }
        
    
}

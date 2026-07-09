// api/contact
import { MongoClient } from 'mongodb'


async function handler(req, res) {
    if (req.method === 'POST') {
        const { email, name, message } = req.body.contactDetails;

        if (!email ||
            !email.includes('@') ||
            !name ||
            name.trim() === '' ||
            !message ||
            message.trim() === ''
        ) {
            res.status(422).json({ message: 'Invalid input.' });
            return;
        }

        //store it in database
        const newMessage = {
            email,
            name,
            message
        };
        console.log("New Message: ", newMessage)

        let client;

        const connectionString =`mongodb+srv://${process.env.mongodb_username}:${process.env.mongodb_password}@${process.env.mongodb_cluster}.pjl9q43.mongodb.net/${process.env.mongodb_database}?appName=Cluster0`


        try {
            if (!process.env.MONGO) {
                res.status(500).json({ message: 'Database config missing' });
                return;
            }

            client = await MongoClient.connect(connectionString)
        } catch (error) {
            res.status(500).json({ message: 'Could not connect to database', error: error })
            return;

        }

        const db = client.db();

        try {
            const result = await db.collection('messages').insertOne(newMessage)
            newMessage.id = result.insertedId;
        } catch (error) {
            client.close();
            res.status(500).json({ message: 'Storing message failed! ', error: error })
            return;
        }

        client.close();


        res
            .status(201)
            .json({ message: 'Successfully stored Message !', data: newMessage })
    }


}

export default handler;

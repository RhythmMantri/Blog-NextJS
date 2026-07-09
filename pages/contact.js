import Head from "next/head";
import ContactForm from "../components/contact/contact-form";
import { Fragment } from "react";

function ContactPage() {
    return (
        <Fragment>
            <Head>
                <title>Contact Me</title>
                <meta
                    name="description" content='Send Me Yur messages! '
                />
            </Head>
            <ContactForm />
        </Fragment>

    )

}

export default ContactPage; 
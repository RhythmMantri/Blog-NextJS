import Image from 'next/image';
import classes from './hero.module.css'

function Hero() {
    return (
        <>
            <section className={classes.hero}>
                <div className={classes.image}>
                    <Image
                        src='/images/site/marsh.jpg'
                        alt='Image'
                        width={300}
                        height={300}
                    />
                </div>
                <h1> Hi ! Rhythm Mantri</h1>
                <p>
                    I blog about web developmwnt - especially
                    frontend frameworks like angular or react.
                </p>
            </section>
        </>
    );

}

export default Hero;
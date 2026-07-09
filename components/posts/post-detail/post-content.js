import ReactMarkdown from 'react-markdown'
import classes from './post-content.module.css'
import PostHeader from './post-header';
import Image from 'next/image';
//import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
//import { atomDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

const SyntaxHighlighter = dynamic(() => 
    import('react-syntax-highlighter').then(mod => mod.Prism), 
    { ssr: false }
);



function PostContent(props) {
    const { post } = props
    const imagePath = `/images/posts/${post.slug}/${post.image}`


    const [vscDarkPlus, setVscDarkPlus] = useState(null);

    useEffect(() => {
        import('react-syntax-highlighter/dist/esm/styles/prism').then(mod => {
            setVscDarkPlus(mod.vscDarkPlus);
        });
    }, []);

    const customRenderers = {
        img: ({ src, alt }) => {
            return <Image
                src={`/images/posts/${post.slug}/${src}`}
                alt={alt}
                width={600}
                height={300}
            />
        },

        code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                >
                    {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
            ) : (
                <code className={className} {...props}>
                    {children}
                </code>
            );
        }

    }

    return (
        <article className={classes.content} >
            <PostHeader title={post.title} image={imagePath} />
            <ReactMarkdown components={customRenderers} >{post.content}</ReactMarkdown>
        </article >
    )
}


export default PostContent;
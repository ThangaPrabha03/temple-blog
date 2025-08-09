import BlogCard from "../Components/BlogCard";

const posts = [
    {
        id:1,
        state:'Tamilnadu',
        title:'Sikkal Singaravelavar Temple of Karthikeya / Muruga',
        summary:"There is nothing quite as mysterious as the sweating idol of the Sikkal Singaravelavar Temple.",
        image :'https://www.nativeplanet.com/img/2019/03/shaouraav-shreshtha-643117-unsplash-1551945242.jpg'
    },

    {
        id:2,
        state:'Kerala',
        title:'Neerputhoor Shiva Temple',
        summary:"This incredible 3,000-year-old lord Shiva temple has a ‘self-manifested shivalinga",
        image:'https://static.toiimg.com/thumb/msid-117947650,imgsize-98960,width-400,resizemode-4/Neerputhoor-Mahadeva-Temple.jpg'
    },
    {
        id:3,
        state:'Karnataka',
        title:'Dharmasthala Temple',
        summary:"Shri Kshetra Dharmasthala, the land of righteousness and piety, is one of south India’s most renowned religious landmarks with a history as old as 800 years. Manjunatheshwara, the chief deity of the spiritual abode",
        image:'https://karnatakatourism.org/wp-content/uploads/2020/05/Vidyashankara-Temple-Sringeri.jpg'
    },
    {
        id:4,
        state:'Odisha',
        title:'Jaganaath Puri',
        summary:'Jagannath Temple in Puri, Odisha, is one of the holiest and most iconic places of worship in India. Every year, millions of devotees visit this grand temple to witness the mesmerizing rituals and experience the divine presence of Lord Jagannath, his brother Balabhadra, and sister Subhadra',
        image:'https://imvoyager.com/wp-content/uploads/2017/10/Puri2.jpg.webp'
    },
];
function BlogList() {
    return(
        <div className="blog-list">
            <h1>Beyond Belief: India’s Most Unique Temples</h1>
            <div>
                {posts.map((post) => (
                    <BlogCard key = {post.id} post={post}/>
                ))}
            </div>
        </div>
    );

}

export default BlogList;
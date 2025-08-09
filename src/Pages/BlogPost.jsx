import { useParams } from "react-router-dom"

const BlogData = {
    1: {
        title:"Sikkal Singaravelavar Temple of Karthikeya / Muruga",
        content:"The temple celebrates a festival every year in mid-October to November, wherein the stone idol of Lord Subramanya profusely sweats! Yes you read that correct. The festival marks the celebrations of the victory of Lord Subramanya over the demon Surapadman and the idol sweats are symbolic of Lord Subramanya's anger who keenly waits to kill the demon. The sweating subsides towards the end of the festival. This water is considered very sacred by the devotees and the visitors, so the sweat water is sprinkled on them as a sign of good luck and prosperity"
    },

    2: {
        title:"Neerputhoor Shiva Temple Water Encircled",
        content:"One of the most incredible aspects of this temple is Lord Shiva’s idol itself. It’s not one of those idols that humans create. Here, Lord Shiva exists in the form of a Swayambhu Shivalinga. Can you pronounce it? Swayam-bhu! It translates to “self-manifested” or “self-born.” So, the legend is that this Shivalinga, which is a symbol of Lord Shiva, just materialized by itself, emerging from the ground.And there’s one more little secret about this temple! You see, the Shivalinga in the Neerputhoor Shiva Temple is always, always covered with water. It’s like a small pond around the god! People think that this water is actually Goddess Ganga herself."

    },

    3: {
        title:"Dharmasthala Temple",
        content:"Unlike most temples that are solely dedicated to Hindu deities, Dharmasthala Temple is unique because it also worships the Dharma Daivas (guardian spirits)—Kalarahu, Kalarkai, Kumarswamy, and Kanyakumari. These divine spirits are believed to be the protectors of Dharma (righteousness) and the temple itself. Their presence adds an unexplained mystical force to Dharmasthala, making it a place where justice and divine law prevail.According to legend, the Dharma Daivas were the ones who instructed the Heggade family to establish the temple and dedicate their lives to the service of Dharma. Even today, these celestial beings are said to oversee all temple affairs.One of the greatest miracles of Dharmasthala Temple is its Annadana (free food service), which has continued uninterrupted for centuries. Every day, the temple provides meals to thousands of devotees, yet the food never runs out, regardless of how many visitors arrive. This unexplained abundance has left many wondering whether it is due to meticulous planning or a divine force ensuring that no devotee leaves the temple hungry."

    },
    4: {
        title:"Jaganaath Puri",
        content:"1.The Mysterious Flag atop the Temple 2.The ‘Nava-Yovana’ Ritua 3. The ‘Ananda Bazar’ (The Divine Food Marketplace) 4. The Subterranean Secrets: The Secret Room  5. No Shadows Cast by the Temple 6.The Eternal Light"
    },
};
function BlogPost() {
    const { id } = useParams();
    const post = BlogData[id];

    return (
        <div className="blog-post">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
        </div>
    );
}


export default BlogPost;
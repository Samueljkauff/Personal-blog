

export function About() {
    return (
        <div className="flex h-full justify-center items-center">
            <div className="flex flex-col w-full mx-10 card justify-around h-9/10">
                <div>
                    <h1 className="text-4xl font-bold! text-center mb-3">About This Blog</h1>
                    <hr />
                </div>
                <div className="flex flex-col gap-3">
                    <h2 className="text-2xl">Introduction</h2>
                    <p>Hello and welcome to my learning blog. My name is Sam Kauffman and this is my platform where I can post about my learning progress and milestones.
                        This blog primarily outline my software development learning but might touch on other topics.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <h2 className="text-2xl">Who am I?</h2>
                    <p>My name is Sam Kauffman. I am a software engineer from Louisville Kentucky. I have been programming since
                        I first started attending Bellarmine Univeristy in 2022. This is where I obtained my Bachelors of art in computer science. I specialize in
                        web development and design all around the stack. With my favorite part of the stack being the frontend, I am still happy to learn
                        and develop on the backend. You can view my personal achievements on <a className="underline hover:text-blue-500 text-[#c084fc]" href="https://sam-kauffman-portfolio.mooo.com/">my portfolio</a>.
                        Anyways I hope you find joy in seeing my brain expansion, thanks for stopping by.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <h2 className="text-2xl">No AI Safe Space</h2>
                    <p>With the dead internet theory just around the corner I decided that I was going to make this platform a strictly
                        no AI space. I wanted to do this because first of all what's the point of a personal blog if an AI is going to
                        write it and second of all once the internet is dead at least we'll have this site. So if sometimes the writting
                        on here is a little improper, at least you know it's written by a human being. Remember I'm a programmer, not a writer...
                    </p>
                    <div className="border border-(--accent-border) bg-(--accent-bg) py-2 text-center rounded-lg">
                        <p>DISCLAIMER: I do believe AI is a great tool for research and learning but in certain spaces... this it not one of them.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
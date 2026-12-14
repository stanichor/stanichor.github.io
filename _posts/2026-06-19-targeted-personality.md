---
layout: post
schema_type: [Article, ScholarlyArticle]
seo_description: "A reanalysis of Tailcalled’s personality test asks which traits people agree on and whether the questions group together as intended."
blurb: "Are personality tests actually measuring anything real? Or are we all just saying words without agreeing on what they mean? It depends on the personality trait!"
title: "Testing Tailcalled's Targeted Personality Test"
date: 2026-06-19
permalink: /targeted-personality/
redirect_from:
  - /tpt/
category: measurement
related:
  - /values-im/
  - /tailcalled-gender/
  - /look-at-items/
---

[Tailcalled created a new personality test](https://tailcalled.substack.com/p/which-personality-traits-are-real), the [Targeted Personality Test](https://www.onlinetests.me/test/pers0/). One of its purposes was to investigate the "realness" of personality traits without relying on the lexical hypothesis. This is done by asking people about concrete, narrow behaviors instead of abstract adjectives. I thought I'd also have a go at the data, both for robustness reasons and because it's fun.

In their post, Tailcalled looks at three measures of how well a trait performs:
- **Trait impact**: The average loading of the concrete behaviors on the trait, calculated by taking the square root of the average correlation of the concrete behaviors with each other. (This measures how much the trait impacts behavior.)
- **Factor model loss**: The difference between the observed trait correlation matrix and a hypothetical correlation matrix if there were only a single factor. (This measures whether multiple traits are being conflated.)
- **Correlation with lexical notion**: I'm not quite sure how this is calculated, other than that it's based on the correlations between the abstract items and concrete items after adjusting for the fact that the concrete items do not perfectly correlate among themselves.

I thought I'd also have a go with my own versions of these measures. For factor model loss, I perform [parallel analysis](https://en.wikipedia.org/wiki/Parallel_analysis) on the concrete items for a trait and report the number of factors it suggests. For the other two measures, I fit a two-factor model in which the concrete items load on one factor and the abstract items load on a second factor, with the two factors allowed to correlate. For trait impact, I report the [average variance extracted](https://en.wikipedia.org/wiki/Average_variance_extracted) (AVE) of the concrete factor (you can determine the "equivalent" loading by taking the square root). For correlation with lexical notion, I use the correlation between the concrete and abstract factors.

## Factor Model Loss

To measure factor model loss, I performed parallel analysis on the concrete items for a trait and report the number of factors it suggested. Traits were one factor was suggested should be those where the concrete items reflect a single underlying construct. Traits with multiple factors may possibly be conflating several distinct constructs under the same label.

| Factors | Traits |
| ------- | ------- | 
| 1       | Art Appreciation, Conservatism, Honesty, Sociability, Well-Being |
| 2       | Adaptability, Anxiety, Attention-Seeking, Authoritarianism, Charisma, Compassion, Creativity, Emotional Expressiveness, Emotional Stability, Humor, Impulsivity, Industriousness, Intellect, Introspection, Irritability, Orderliness, Perfectionism, Self-Control, Sensation-Seeking |
| 3       | Conformity, Easy-Goingness, Trust |

## Correlation with Lexical Notion + Trait Impact

For each trait, I fit a two-factor model in which the concrete items load on one factor and the abstract items load on a second factor. 

The number in parentheses beside the trait name is the correlation between the concrete and abstract factors. Higher values indicate that the abstract trait label corresponds more closely to the cluster of concrete behaviors.

Within each trait, I also report √AVE (the square root of the average variance extracted) for both factors. This serves as a measure of trait impact: higher values indicate that the factor explains more of the variation in its items.

<details>
  <summary>Art Appreciation (corr = 0.67, concrete √AVE = 0.68)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.78)</strong>
      <ul>
        <li>I appreciate art (0.87)</li>
        <li>I believe in the importance of art (0.84)</li>
        <li>I do not like poetry (-0.61)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.68)</strong>
      <ul>
        <li>I don&#x27;t find much pleasure in looking at art (-0.82)</li>
        <li>I think art is a waste of time because it is not to any practical benefit (-0.80)</li>
        <li>I associate art with boredom and snobbery (-0.74)</li>
        <li>I visit art galleries (0.73)</li>
        <li>I believe that a good way to get educated about other cultures is to look at their art (0.63)</li>
        <li>I find the atmosphere of art galleries to be very comfortable (0.61)</li>
        <li>I am bad at drawing (-0.20)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Orderliness (corr = 0.63, concrete √AVE = 0.50)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.79)</strong>
      <ul>
        <li>I am orderly (0.85)</li>
        <li>I keep things tidy (0.85)</li>
        <li>I often forget to put things back in their proper place (-0.65)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.50)</strong>
      <ul>
        <li>I keep my home tidy (0.81)</li>
        <li>I don&#x27;t see the need in tidying up as I can find my things anyway (-0.61)</li>
        <li>I don&#x27;t have the energy to tidy up my living place (-0.59)</li>
        <li>I don&#x27;t really notice if things are messy (-0.55)</li>
        <li>I remember to water plants when needed (0.33)</li>
        <li>I have lots of unread emails (-0.33)</li>
        <li>I write things that must be bought on a list to keep track of them (0.27)</li>
        <li>I make a plan ahead of holidays for what to do each day during the holiday (0.22)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Well-Being (corr = 0.59, concrete √AVE = 0.53)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.76)</strong>
      <ul>
        <li>I am happy (0.85)</li>
        <li>I love life (0.78)</li>
        <li>I dislike myself (-0.65)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.53)</strong>
      <ul>
        <li>I feel that I am a burden on my loved ones (-0.68)</li>
        <li>I believe I have the ability to cope with whatever problems life throws at me (0.60)</li>
        <li>I feel like others find my appearance repulsive (-0.57)</li>
        <li>I am happy about how it is going for my family (0.56)</li>
        <li>I feel like it is dangerous to be too happy, as it will lead to things going wrong (-0.52)</li>
        <li>I engage in lots of enjoyable activities in my free time (0.47)</li>
        <li>I feel I have friends that I can rely on for support (0.44)</li>
        <li>I spend time on social media, looking at successful people and feeling envious of how well they are doing (-0.36)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Conservatism (corr = 0.59, concrete √AVE = 0.57)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.70)</strong>
      <ul>
        <li>I am politically conservative (0.84)</li>
        <li>I tend to vote for liberal political candidates (-0.72)</li>
        <li>I believe in one true religion (0.50)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.57)</strong>
      <ul>
        <li>I oppose gay marriage (0.80)</li>
        <li>I believe we must reduce immigration (0.70)</li>
        <li>Leftists are reckless about the economy (0.65)</li>
        <li>I believe we need greener energy (-0.65)</li>
        <li>I take part in leftist political marches and protests (-0.62)</li>
        <li>I do not trust conservative politicians (-0.56)</li>
        <li>Children ought to be empowered to be more independent and know their rights (-0.45)</li>
        <li>I would never get a tattoo (0.44)</li>
        <li>I believe that laws ought to be strongly enforced (0.41)</li>
        <li>I dress in a modest manner (0.26)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Charisma (corr = 0.55, concrete √AVE = 0.42)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.78)</strong>
      <ul>
        <li>I am charismatic (0.81)</li>
        <li>I am skilled at handling social situations (0.78)</li>
        <li>I lack the talent for influencing people (-0.76)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.42)</strong>
      <ul>
        <li>I accidentally tend to make bad first impressions because I am awkward (-0.67)</li>
        <li>If I&#x27;m at a party where I don&#x27;t know many people, I often spend a lot of time by myself, rather than striking up conversation (-0.66)</li>
        <li>I tend to be awkward when doing presentations for people (-0.58)</li>
        <li>I go out of my way to find shared things to talk about with people I want to befriend (0.39)</li>
        <li>My coworkers treat me like I am a role model for them (0.38)</li>
        <li>I share what I do on social media and inspire others to do similar things (0.24)</li>
        <li>When someone close to me has helped me, I give praise to them so they will help me more later (0.23)</li>
        <li>I tend to hedge my claims, e.g. saying &quot;maybe&quot; or &quot;sometimes&quot; or &quot;I think&quot; a lot to appear less certain (-0.23)</li>
        <li>I think about where conversations are going so that I can steer them towards everyone feeling comfortable and sharing their perspective (0.21)</li>
        <li>In conversations, I jump straight to the point rather than doing smalltalk and other irrelevant things (-0.16)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Intellect (corr = 0.50, concrete √AVE = 0.48)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.77)</strong>
      <ul>
        <li>I am quick to understand things (0.81)</li>
        <li>I am intelligent (0.75)</li>
        <li>I can handle a lot of information (0.74)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.48)</strong>
      <ul>
        <li>I&#x27;ve often been very quick at grasping topics that others find difficult in school (0.70)</li>
        <li>I&#x27;ve done well at exams in school (0.55)</li>
        <li>I am quick at reading big, advanced books (0.49)</li>
        <li>I end up feeling clueless about what others are talking about at work (-0.46)</li>
        <li>When I try to learn new skills for work, I keep doing things wrong (-0.46)</li>
        <li>I don&#x27;t understand how to play board games or card games (-0.43)</li>
        <li>At work, I often end up providing instruction to coworkers (0.33)</li>
        <li>My choice of career was a mistake (-0.30)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Sociability (corr = 0.49, concrete √AVE = 0.39)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.77)</strong>
      <ul>
        <li>I usually like to spend my free time with people (0.79)</li>
        <li>I am sociable (0.76)</li>
        <li>I avoid company (-0.75)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.39)</strong>
      <ul>
        <li>I like to dance with people at parties (0.57)</li>
        <li>I have groups of people (outside of work) that I regularly meet up with (0.53)</li>
        <li>I don&#x27;t know how to do smalltalk (-0.47)</li>
        <li>I love doing presentations of topics that interest me to crowds of people (0.38)</li>
        <li>I enjoy cooking food for other people (0.35)</li>
        <li>I find teamwork to be a effective way to learn new skills (0.33)</li>
        <li>I&#x27;d find it a bothersome to go with a friend to an activity that I am not interested in (-0.29)</li>
        <li>I use headphones to avoid having people try to start conversations with me (-0.23)</li>
        <li>I have been bullied in school (-0.09)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Emotional Stability (corr = 0.49, concrete √AVE = 0.43)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.77)</strong>
      <ul>
        <li>I am emotionally stable (0.81)</li>
        <li>I get overwhelmed by emotions (-0.77)</li>
        <li>I think that my moods don&#x27;t change more than most people&#x27;s do (0.72)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.43)</strong>
      <ul>
        <li>I can stay stable and composed while coming up with solutions to urgent problems at work, even if my coworkers are worried and panicking (0.63)</li>
        <li>I can calmly deal with bureaucracy in emergency situations (0.58)</li>
        <li>If someone is trying to manipulate someone close to me, then I can stay calm while unravelling the lies (0.54)</li>
        <li>I go from happy to suddenly quite sad if a minor part of my daily routine goes wrong (-0.48)</li>
        <li>I can easily tolerate being around toxic people (0.28)</li>
        <li>If someone I hold dear does something that upsets me, then I can end up assuming that they want to hurt me, when more likely it was an accident (-0.26)</li>
        <li>I have had a dramatic breakup where my relationship with someone was totally destroyed and I hated them afterwards (-0.21)</li>
        <li>I suddenly become quite excited if a minor part of my plan goes better than expected (-0.07)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Authoritarianism (corr = 0.45, concrete √AVE = 0.41)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.65)</strong>
      <ul>
        <li>I respect authority (0.78)</li>
        <li>I rebel against authority (-0.69)</li>
        <li>I believe that we should be tough on crime (0.41)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.41)</strong>
      <ul>
        <li>I believe that it is important that everyone respects the law (0.62)</li>
        <li>I respect the hierarchy at my workplace (0.53)</li>
        <li>If I feel a rule is bad then I will deliberately violate it out of principle (-0.47)</li>
        <li>I think the police are terrible (-0.45)</li>
        <li>I think it is important to pay good attention to training in following rules and regulations at work (0.42)</li>
        <li>I would never text while driving (0.21)</li>
        <li>I&#x27;ve protested against getting poor grades in school that I&#x27;ve felt were unfair (-0.20)</li>
        <li>I broke the rules the government had set for preventing COVID spread (-0.18)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Attention-Seeking (corr = 0.42, concrete √AVE = 0.41)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.68)</strong>
      <ul>
        <li>I seek attention (0.73)</li>
        <li>I hate being the center of attention (-0.69)</li>
        <li>I put on a show to impress people (0.63)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.41)</strong>
      <ul>
        <li>I don&#x27;t like the attention I get at big parties like my birthdays or my wedding (-0.64)</li>
        <li>I am afraid of participating in events where a lot of people would be looking at me perform (-0.53)</li>
        <li>I find it embarrassing to be praised for my achievements/abilities (-0.47)</li>
        <li>When I organize events, I find it important to emphasize to people that it was me who planned the event (0.34)</li>
        <li>In groups, if someone is telling a story about themselves, then I will often bring up relevant personal experiences and start telling my own story (0.33)</li>
        <li>If nobody is talking to me at a social event, I will often bring up a relatable topic (such as politics or the weather) to begin conversation (0.32)</li>
        <li>If I&#x27;m out in public and my companions start acting weird and silly, I would worry people are judging me (-0.21)</li>
        <li>I try to moderate my mood so people will find me more exciting and pay attention to me (0.19)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Anxiety (corr = 0.41, concrete √AVE = 0.35)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.81)</strong>
      <ul>
        <li>I am an anxious person (0.84)</li>
        <li>I worry about things (0.83)</li>
        <li>I panic easily (0.76)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.35)</strong>
      <ul>
        <li>I&#x27;m anxious about whether my friends secretly dislike me (0.51)</li>
        <li>I think that even if I do badly at a big exam or job interview, I will still have lots of good opportunities in life (-0.50)</li>
        <li>I would feel uncomfortable about asking for assistance in a supermarket (0.42)</li>
        <li>If part of my home (e.g. plumbing) was old and needed replacement, I would feel confident in handling that (-0.35)</li>
        <li>If I get lost, I like thinking of it as being an adventure (-0.28)</li>
        <li>I stress about making sure that my house is fine when holding an event for my family (0.28)</li>
        <li>I am worried about my family members when they get sick (0.08)</li>
        <li>I avoid learning about bad stuff happening on the other side of the globe that will never affect me personally (0.01)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Emotional Expressiveness (corr = 0.39, concrete √AVE = 0.34)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.68)</strong>
      <ul>
        <li>I express my emotions (0.73)</li>
        <li>I reveal little about myself (-0.68)</li>
        <li>I express myself easily (0.65)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.34)</strong>
      <ul>
        <li>I find it physically difficult to show emotions; my expression just naturally tends toward a neutral state (-0.53)</li>
        <li>I feel that I ought to fix my own problems, rather than telling other people about them (-0.41)</li>
        <li>If someone asks &quot;How are you?&quot;, I will answer honestly even when I am feeling bad (0.37)</li>
        <li>When I&#x27;m feeling happy, I love talking about how great everything is going (0.36)</li>
        <li>If someone is treating me in a way that I am uncomfortable with, then I am capable of explaining what bothers me to them (0.30)</li>
        <li>When I get angry at people, I scream and jump rather than being quietly angry (0.30)</li>
        <li>I would find it scary and embarrassing to cry at a funeral (-0.27)</li>
        <li>Sometimes I try to debate something in a detached way while my debate partner ends up very emotional and upset about it (-0.25)</li>
        <li>I enjoy writing texts that describe a scene with a clear mood (0.19)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Humor (corr = 0.38, concrete √AVE = 0.36)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.76)</strong>
      <ul>
        <li>I am humorous (0.80)</li>
        <li>I seldom joke around (-0.75)</li>
        <li>I laugh a lot (0.71)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.36)</strong>
      <ul>
        <li>I use humor for coping with tough things (0.61)</li>
        <li>I am often sarcastic and make fun of myself and others (0.45)</li>
        <li>I like to watch comedy films and/or stand-up comedy (0.38)</li>
        <li>I feel that people excessively use humor to distract from serious problems (-0.28)</li>
        <li>I often play silly pranks on people close to me (0.28)</li>
        <li>I think that most supposedly funny stuff that people share is not really that funny (-0.18)</li>
        <li>I worry that people will judge me if I laugh too hard (-0.06)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Honesty (corr = 0.37, concrete √AVE = 0.39)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.70)</strong>
      <ul>
        <li>I tell a lot of lies (-0.76)</li>
        <li>I tell the truth (0.71)</li>
        <li>I cheat to get ahead (-0.61)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.39)</strong>
      <ul>
        <li>I wouldn&#x27;t steal money from rich people, even if I could get away with it (0.58)</li>
        <li>I would cheat on an exam if it is difficult and hard (-0.56)</li>
        <li>If a shop makes a mistake that gets me my things cheaper, I make sure to inform them so I can pay them what they deserve (0.49)</li>
        <li>I exaggerate stories about myself to make them more exciting (-0.37)</li>
        <li>I&#x27;ve lied to avoid having my parents be overprotective of me (-0.35)</li>
        <li>I admit when I cause problems at work, even if I worry I may end up getting fired for it (0.21)</li>
        <li>If I saw someone do a minor violation of a policy at work, I would make sure to report them (0.17)</li>
        <li>If someone gives me a gift that ends up useless, I would pretend the gift is good so the giver feels useful (-0.07)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Creativity (corr = 0.36, concrete √AVE = 0.37)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.66)</strong>
      <ul>
        <li>I am creative (0.74)</li>
        <li>I am able to come up with new and different ideas (0.64)</li>
        <li>I have a vivid imagination (0.60)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.37)</strong>
      <ul>
        <li>When I have a puzzling problem at work, I am good at analyzing it to find a fixable root cause (0.48)</li>
        <li>I am bad at coming up with fictional stories (-0.46)</li>
        <li>I am good at creating visualizations that help people understand a concept (0.44)</li>
        <li>I don&#x27;t feel I can come up with many good ideas when brainstorming with a group of people (-0.41)</li>
        <li>At work I avoid coming up with new methods, and instead just copy old ones that have worked before (-0.37)</li>
        <li>I like making making quizzes/games or planning adventures/trips for people (0.31)</li>
        <li>I have a hobby of creating decorations for my home (0.21)</li>
        <li>I was better at math than humanities at school (0.03)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Industriousness (corr = 0.35, concrete √AVE = 0.37)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.62)</strong>
      <ul>
        <li>I neglect my duties (-0.65)</li>
        <li>I start tasks right away (0.64)</li>
        <li>I work hard (0.59)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.37)</strong>
      <ul>
        <li>I often feel too lazy to clean my house (-0.51)</li>
        <li>I can&#x27;t stand working with lazy people (0.45)</li>
        <li>If I have a task at work that I know is going to involve a lot of bureaucracy, I will likely procrastinate on it (-0.44)</li>
        <li>Sometimes when trying to do a task, I can end up spending a long time just staring while not getting anything done (-0.42)</li>
        <li>At work, I try to do my tasks extra slowly or avoid saying when I&#x27;m done, to avoid being assigned more tasks (-0.34)</li>
        <li>I feel that if I do not work hard enough, then that is going to screw over others (0.30)</li>
        <li>I put in extra thought or practice in my spare time for team games to avoid being the weak link in the team (0.16)</li>
        <li>If I notice that someone at work has a problem, I love going in and seeing if I can help fix it (0.09)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Self-Control (corr = 0.34, concrete √AVE = 0.33)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.67)</strong>
      <ul>
        <li>I easily resist temptations (0.74)</li>
        <li>I have good self-control (0.69)</li>
        <li>I rarely overindulge (0.56)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.33)</strong>
      <ul>
        <li>I have a hard time controlling my diet (-0.54)</li>
        <li>I am bad at saving money (-0.54)</li>
        <li>I can&#x27;t stop myself from constantly checking social media (-0.39)</li>
        <li>I stay up at night for longer than I feel I should (-0.28)</li>
        <li>I make sexual mistakes because I get too horny (-0.28)</li>
        <li>If I think my friends are doing something stupid, I can easily resist peer pressure to join in (0.22)</li>
        <li>I try to seem in control during emergencies (0.16)</li>
        <li>I avoid drinking excessive amounts of alcohol (0.14)</li>
        <li>If I have a deadline at work, I can work overtime and cancel my commitments in my free time to ensure I make it (0.12)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Compassion (corr = 0.34, concrete √AVE = 0.33)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.74)</strong>
      <ul>
        <li>I am concerned about others (0.77)</li>
        <li>I am compassionate (0.76)</li>
        <li>I am sensitive to the needs of others (0.71)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.33)</strong>
      <ul>
        <li>If people can&#x27;t pay back their debts, then it&#x27;s their own fault and I don&#x27;t feel bad for consequences that might befall them (-0.51)</li>
        <li>If the pet of someone close to me had run away, I might joke that it could have been run over by a car (-0.47)</li>
        <li>I feel uncomfortable if my friends are unhappy (0.44)</li>
        <li>I show support to people who feel concerned about catching diseases (0.32)</li>
        <li>If people seem upset, I try to figure out whether they have a real problem or are just being dramatic (-0.28)</li>
        <li>I give things to homeless people (0.26)</li>
        <li>If someone asked for feedback about food they were proud of making, and I didn&#x27;t like the food, I&#x27;d tell them it sucks (-0.23)</li>
        <li>If people don&#x27;t want to date me, it&#x27;s usually because they are shallow assholes (-0.17)</li>
        <li>I know how to make sad people feel happier after they&#x27;ve lost someone close to them (0.08)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Introspection (corr = 0.24, concrete √AVE = 0.32)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.63)</strong>
      <ul>
        <li>I love to reflect on things (0.69)</li>
        <li>I like to get lost in thought (0.60)</li>
        <li>I try to understand myself (0.58)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.32)</strong>
      <ul>
        <li>If I don&#x27;t understand an event, I will try a lot to figure out what happened - why people did what they did (0.48)</li>
        <li>I try to think about how I could improve my abilities (0.43)</li>
        <li>If I have a strong emotional reaction to something, I keep thinking about why until I come up with an explanation (0.39)</li>
        <li>I believe that introspecting too much can damage your psyche (-0.25)</li>
        <li>I am often thinking back to past times that I found enjoyable (0.23)</li>
        <li>I don&#x27;t believe it&#x27;s worth thinking about things you can&#x27;t change (-0.20)</li>
        <li>I avoid thinking about past experiences when they make me feel sad or embarrassed (-0.13)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Impulsivity (corr = 0.24, concrete √AVE = 0.26)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.64)</strong>
      <ul>
        <li>I make rash decisions (0.74)</li>
        <li>I am impulsive (0.72)</li>
        <li>I stop to think things over before doing anything (-0.41)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.26)</strong>
      <ul>
        <li>I impulsively end up making reservations or buying tickets to things without thinking through the best time or place to do it (0.43)</li>
        <li>When going out to stores I usually end up buying something I don&#x27;t need (0.38)</li>
        <li>I would never quit my job before having a new job ready (-0.26)</li>
        <li>I agree to tasks at work before figuring out all the details such as my responsibilities or the deadlines (0.23)</li>
        <li>I dislike surprise parties (-0.20)</li>
        <li>Before I get started working on a task, I make sure to gather all the things I need for the task (-0.18)</li>
        <li>Sometimes I do random physical things such as jumping around (0.14)</li>
        <li>Before leaving my home, I make sure to check the traffic, weather forecasts, and other things that might need to be taken into account (-0.10)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Trust (corr = 0.22, concrete √AVE = 0.23)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.69)</strong>
      <ul>
        <li>I trust people (0.81)</li>
        <li>I feel that most people can&#x27;t be trusted (-0.78)</li>
        <li>I believe that people are basically moral (0.40)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.23)</strong>
      <ul>
        <li>I think people will never help you unless it benefits themselves somehow (-0.37)</li>
        <li>I think my potential dating partners secretly have horribly judgemental thoughts about me, even if they pretend to be nice (-0.31)</li>
        <li>I believe that if I lend money to my friends, they would pay me back when it is feasible (0.23)</li>
        <li>I trust children when they say they have a problem or need help (0.22)</li>
        <li>Police usually have to deal with dishonest criminals, who will say anything to slip out of the law (-0.18)</li>
        <li>I trust that my coworkers will be qualified to do their jobs, even when I haven&#x27;t seen them work (0.16)</li>
        <li>If someone comes to me with a problem that they need help on, I trust them to have provided accurate and relevant information for me to help them (0.16)</li>
        <li>I think companies contaminate their food with chemicals that they don&#x27;t put on the labels (-0.12)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Irritability (corr = 0.21, concrete √AVE = 0.22)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.78)</strong>
      <ul>
        <li>I get angry easily (0.84)</li>
        <li>I seldom get mad (-0.78)</li>
        <li>I am irritable (0.72)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.22)</strong>
      <ul>
        <li>I get very annoyed if buses/trains are cancelled and I have to wait a long time as a result (0.29)</li>
        <li>I&#x27;d get angry at my family if they got sick (0.27)</li>
        <li>If people at work mess up, I&#x27;d always have patience with helping them repair the problem and improve themselves (-0.26)</li>
        <li>I can&#x27;t stand the sound of another person chewing (0.24)</li>
        <li>I get frustrated when I can&#x27;t figure out a problem at work (0.23)</li>
        <li>If a company I ordered something from has a delay, I&#x27;m fine with waiting a bit, as long as I still get my order (-0.19)</li>
        <li>I have had a long, close relationship with someone who often took terrible advantage of me (0.12)</li>
        <li>If people I am close with confront me about something, I&#x27;d usually take the blame, even if I don&#x27;t think it is my fault (-0.04)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Sensation-Seeking (corr = 0.20, concrete √AVE = 0.25)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.72)</strong>
      <ul>
        <li>I seek adventure (0.80)</li>
        <li>I seek excitement (0.79)</li>
        <li>I love dangerous situations (0.55)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.25)</strong>
      <ul>
        <li>I try to avoid drunk people when I&#x27;m outside, as they seem risky to be around (-0.34)</li>
        <li>I enjoy looking down at the ground from dizzyingly high places (0.31)</li>
        <li>Rollercoasters make me afraid of getting maimed (-0.29)</li>
        <li>I have had sex outdoors (0.27)</li>
        <li>I like physically intense sports (0.25)</li>
        <li>I wouldn&#x27;t dare to put a lot of money in a risky investment (-0.19)</li>
        <li>I was well-behaved in school (-0.17)</li>
        <li>I find it exciting when people are loudly arguing with each other (0.08)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Perfectionism (corr = 0.19, concrete √AVE = 0.28)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.56)</strong>
      <ul>
        <li>I want every detail to be taken care of (0.67)</li>
        <li>I want everything to be perfect (0.66)</li>
        <li>I am hard to satisfy (0.26)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.28)</strong>
      <ul>
        <li>I cannot be bothered to ensure that my house looks perfect (-0.40)</li>
        <li>I try to make sure that my appearance (hair, outfit, etc.) is perfect (0.35)</li>
        <li>I spend money to come up with the perfect storage systems (0.31)</li>
        <li>I don&#x27;t consider it sloppy if people let some details be imperfect (-0.30)</li>
        <li>At work, it is more important that I get as much done as possible than that all the details are perfect (-0.29)</li>
        <li>I think that imperfect work might get me fired (0.19)</li>
        <li>I experiment with recipes to optimize them to be as perfectly delicious as possible (0.10)</li>
        <li>I don&#x27;t mind being second place in games (-0.09)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Conformity (corr = 0.17, concrete √AVE = 0.21)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.59)</strong>
      <ul>
        <li>I like to be thought of as a normal kind of person (0.65)</li>
        <li>I see myself as an average person (0.61)</li>
        <li>I am conformist (0.51)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.21)</strong>
      <ul>
        <li>I respected teachers in school (0.30)</li>
        <li>I have the standard goals in life: get married and have children and my own home (0.26)</li>
        <li>I am not a religious person (-0.24)</li>
        <li>I trust the government to know what to do about epidemics (0.22)</li>
        <li>I wear unusual clothes to work (-0.22)</li>
        <li>I avoid voicing my disagreement at work if everyone else thinks we should do something one way (0.20)</li>
        <li>I keep things in my home that others find creepy (e.g. animal skeletons or spiders) (-0.18)</li>
        <li>I have a deal to make my working times unusually flexible (-0.15)</li>
        <li>I am interested in spirituality that happens outside of traditional religions (0.05)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Adaptability (corr = 0.08, concrete √AVE = 0.25)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.27)</strong>
      <ul>
        <li>I am adaptable (0.34)</li>
        <li>I prefer variety to routine (0.33)</li>
        <li>I dislike changes (0.02)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.25)</strong>
      <ul>
        <li>I can easily adapt to living in foreign cultures (0.38)</li>
        <li>I can learn to perform a new kind of job that I haven&#x27;t tried before (0.37)</li>
        <li>If I&#x27;m missing some ingredients for a meal I&#x27;m cooking, then I can improvise an alternative (0.35)</li>
        <li>If I have to speak about some topic, I can quickly figure out the key points and prepare a presentation with short notice (0.31)</li>
        <li>I can&#x27;t deal with if a friend cancels an event we had planned (-0.10)</li>
        <li>I find it bothersome to deal with new requirements about how to be eco-friendly (-0.09)</li>
        <li>I often re-watch TV shows or re-read stories (-0.06)</li>
        <li>I have a strict morning routine that I can&#x27;t stand breaking (-0.02)</li>
      </ul>
    </div>
</details>

<details>
  <summary>Easy-Goingness (corr = 0.08, concrete √AVE = 0.15)</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Abstract Factor (√AVE = 0.44)</strong>
      <ul>
        <li>I have a slow pace to my life (0.53)</li>
        <li>I hang around doing nothing (0.50)</li>
        <li>I take it easy (0.26)</li>
      </ul>
      <strong>Concrete Factor (√AVE = 0.15)</strong>
      <ul>
        <li>I spent a lot of effort on parenting (-0.20)</li>
        <li>I don&#x27;t feel the need to arrange any elaborate events to go to in my free time (0.19)</li>
        <li>I think it is best to take it easy about exams and interviews, rather than worrying a bunch about doing it right (0.19)</li>
        <li>I don&#x27;t feel like I should have breaks at work unless I&#x27;ve &quot;earned&quot; them by finishing something productive (-0.17)</li>
        <li>In the evening I tend to relax and watch some videos/TV (0.15)</li>
        <li>I have a stressful job (-0.11)</li>
        <li>I think you&#x27;ve got to have low expectations of others, as otherwise they will let you down (0.03)</li>
        <li>I get angry about politics (0.00)</li>
      </ul>
    </div>
</details>

## Reassigning Items to Traits

A problem we see is that some items load very weakly on their respective traits. Upon further examination, I began to suspect that some of them do not load on their assigned trait at all, but rather on a different one. For example, an item such as "If nobody is talking to me at a social event, I will often bring up a relatable topic (such as politics or the weather) to begin conversation" is assigned to the Attention-Seeking factor but may fit better under the Charisma factor. So let's see how the factors look when I reassign[^reassignment] items to factors.

<details>
  <summary>Art Appreciation</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I appreciate art (0.89)</li>
        <li>I believe in the importance of art (0.85)</li>
        <li>I don&#x27;t find much pleasure in looking at art (-0.83)</li>
        <li>I think art is a waste of time because it is not to any practical benefit (-0.82)</li>
        <li>I associate art with boredom and snobbery (-0.76)</li>
        <li>I visit art galleries (0.71)</li>
        <li>I believe that a good way to get educated about other cultures is to look at their art (0.68)</li>
        <li>I do not like poetry (-0.62)</li>
        <li>I find the atmosphere of art galleries to be very comfortable (0.57)</li>
        <li>I enjoy writing texts that describe a scene with a clear mood (0.44)</li>
        <ul>
          <li><i>Originally assigned to Emotional Expressiveness</i></li>
        </ul>
        <li>I have a hobby of creating decorations for my home (0.40)</li>
        <ul>
          <li><i>Originally assigned to Creativity</i></li>
        </ul>
        <li>I am interested in spirituality that happens outside of traditional religions (0.38)</li>
        <ul>
          <li><i>Originally assigned to Conformity</i></li>
        </ul>
        <li>If people can&#x27;t pay back their debts, then it&#x27;s their own fault and I don&#x27;t feel bad for consequences that might befall them (-0.37)</li>
        <ul>
          <li><i>Originally assigned to Compassion</i></li>
        </ul>
        <li>I was better at math than humanities at school (-0.35)</li>
        <ul>
          <li><i>Originally assigned to Creativity</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I am bad at drawing</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/artappreciation.png" width="1000" alt="Art appreciation correlates 0.72 with valuing art and −0.73 with finding paintings uninteresting.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Orderliness</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I keep things tidy (0.90)</li>
        <li>I keep my home tidy (0.88)</li>
        <li>I am orderly (0.83)</li>
        <li>I often feel too lazy to clean my house (-0.69)</li>
        <ul>
          <li><i>Originally assigned to Industriousness</i></li>
        </ul>
        <li>I cannot be bothered to ensure that my house looks perfect (-0.68)</li>
        <ul>
          <li><i>Originally assigned to Perfectionism</i></li>
        </ul>
        <li>I don&#x27;t have the energy to tidy up my living place (-0.64)</li>
        <li>I often forget to put things back in their proper place (-0.64)</li>
        <li>I don&#x27;t see the need in tidying up as I can find my things anyway (-0.60)</li>
        <li>I don&#x27;t really notice if things are messy (-0.56)</li>
        <li>I remember to water plants when needed (0.38)</li>
        <li>Before I get started working on a task, I make sure to gather all the things I need for the task (0.36)</li>
        <ul>
          <li><i>Originally assigned to Impulsivity</i></li>
        </ul>
        <li>I spend money to come up with the perfect storage systems (0.35)</li>
        <ul>
          <li><i>Originally assigned to Perfectionism</i></li>
        </ul>
        <li>I have lots of unread emails (-0.34)</li>
        <li>I have a strict morning routine that I can&#x27;t stand breaking (0.32)</li>
        <ul>
          <li><i>Originally assigned to Adaptability</i></li>
        </ul>
        <li>If I have a task at work that I know is going to involve a lot of bureaucracy, I will likely procrastinate on it (-0.32)</li>
        <ul>
          <li><i>Originally assigned to Industriousness</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I write things that must be bought on a list to keep track of them</li>
        <li>I make a plan ahead of holidays for what to do each day during the holiday</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/orderliness.png" width="1000" alt="Orderliness. Three tidiness items correlate 0.67 to 0.81 with each other but much less with planning and routines.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Well-Being</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am happy (0.83)</li>
        <li>I dislike myself (-0.74)</li>
        <li>I love life (0.73)</li>
        <li>I feel that I am a burden on my loved ones (-0.72)</li>
        <li>I believe I have the ability to cope with whatever problems life throws at me (0.65)</li>
        <li>I feel like others find my appearance repulsive (-0.62)</li>
        <li>I think that even if I do badly at a big exam or job interview, I will still have lots of good opportunities in life (0.61)</li>
        <ul>
          <li><i>Originally assigned to Anxiety</i></li>
        </ul>
        <li>I think my potential dating partners secretly have horribly judgemental thoughts about me, even if they pretend to be nice (-0.60)</li>
        <ul>
          <li><i>Originally assigned to Trust</i></li>
        </ul>
        <li>I am happy about how it is going for my family (0.56)</li>
        <li>I feel like it is dangerous to be too happy, as it will lead to things going wrong (-0.55)</li>
        <li>I engage in lots of enjoyable activities in my free time (0.52)</li>
        <li>I am afraid of participating in events where a lot of people would be looking at me perform (-0.49)</li>
        <ul>
          <li><i>Originally assigned to Attention-Seeking</i></li>
        </ul>
        <li>I feel I have friends that I can rely on for support (0.46)</li>
        <li>My choice of career was a mistake (-0.42)</li>
        <ul>
          <li><i>Originally assigned to Intellect</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I spend time on social media, looking at successful people and feeling envious of how well they are doing</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/wellbeing.png" width="1000" alt="Well-being. Happiness correlates 0.71 with loving life and −0.55 with disliking oneself.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Conservatism</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am politically conservative (0.89)</li>
        <li>I oppose gay marriage (0.84)</li>
        <li>I believe we must reduce immigration (0.73)</li>
        <li>I tend to vote for liberal political candidates (-0.72)</li>
        <li>I believe we need greener energy (-0.66)</li>
        <li>Leftists are reckless about the economy (0.64)</li>
        <li>I take part in leftist political marches and protests (-0.61)</li>
        <li>I believe in one true religion (0.50)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I dress in a modest manner</li>
        <li>I would never get a tattoo</li>
        <li>I believe that laws ought to be strongly enforced</li>
        <li>I do not trust conservative politicians</li>
        <li>Children ought to be empowered to be more independent and know their rights</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/conservativism.png" width="1000" alt="Political conservatism correlates 0.67 with wanting less immigration and −0.64 with voting for liberal candidates.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Charisma</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am skilled at handling social situations (0.81)</li>
        <li>I am charismatic (0.79)</li>
        <li>I lack the talent for influencing people (-0.74)</li>
        <li>I accidentally tend to make bad first impressions because I am awkward (-0.68)</li>
        <li>If I&#x27;m at a party where I don&#x27;t know many people, I often spend a lot of time by myself, rather than striking up conversation (-0.67)</li>
        <li>I tend to be awkward when doing presentations for people (-0.65)</li>
        <li>I don&#x27;t know how to do smalltalk (-0.63)</li>
        <ul>
          <li><i>Originally assigned to Sociability</i></li>
        </ul>
        <li>If I have to speak about some topic, I can quickly figure out the key points and prepare a presentation with short notice (0.60)</li>
        <ul>
          <li><i>Originally assigned to Adaptability</i></li>
        </ul>
        <li>I can stay stable and composed while coming up with solutions to urgent problems at work, even if my coworkers are worried and panicking (0.57)</li>
        <ul>
          <li><i>Originally assigned to Emotional Stability</i></li>
        </ul>
        <li>I love doing presentations of topics that interest me to crowds of people (0.55)</li>
        <ul>
          <li><i>Originally assigned to Sociability</i></li>
        </ul>
        <li>I end up feeling clueless about what others are talking about at work (-0.54)</li>
        <ul>
          <li><i>Originally assigned to Intellect</i></li>
        </ul>
        <li>If nobody is talking to me at a social event, I will often bring up a relatable topic (such as politics or the weather) to begin conversation (0.53)</li>
        <ul>
          <li><i>Originally assigned to Attention-Seeking</i></li>
        </ul>
        <li>If someone is treating me in a way that I am uncomfortable with, then I am capable of explaining what bothers me to them (0.52)</li>
        <ul>
          <li><i>Originally assigned to Emotional Expressiveness</i></li>
        </ul>
        <li>I don&#x27;t feel I can come up with many good ideas when brainstorming with a group of people (-0.51)</li>
        <ul>
          <li><i>Originally assigned to Creativity</i></li>
        </ul>
        <li>My coworkers treat me like I am a role model for them (0.45)</li>
        <li>I try to seem in control during emergencies (0.45)</li>
        <ul>
          <li><i>Originally assigned to Self-Control</i></li>
        </ul>
        <li>I know how to make sad people feel happier after they&#x27;ve lost someone close to them (0.39)</li>
        <ul>
          <li><i>Originally assigned to Compassion</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I go out of my way to find shared things to talk about with people I want to befriend</li>
        <li>I share what I do on social media and inspire others to do similar things</li>
        <li>When someone close to me has helped me, I give praise to them so they will help me more later</li>
        <li>I think about where conversations are going so that I can steer them towards everyone feeling comfortable and sharing their perspective</li>
        <li>I tend to hedge my claims, e.g. saying &quot;maybe&quot; or &quot;sometimes&quot; or &quot;I think&quot; a lot to appear less certain</li>
        <li>In conversations, I jump straight to the point rather than doing smalltalk and other irrelevant things</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/charisma.png" width="1000" alt="Charisma. Skill in social situations correlates 0.67 with describing oneself as charismatic and −0.59 with reporting little talent for influencing people.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Intellect</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am quick to understand things (0.84)</li>
        <li>I can handle a lot of information (0.76)</li>
        <li>When I have a puzzling problem at work, I am good at analyzing it to find a fixable root cause (0.76)</li>
        <ul>
          <li><i>Originally assigned to Creativity</i></li>
        </ul>
        <li>I am intelligent (0.75)</li>
        <li>I&#x27;ve often been very quick at grasping topics that others find difficult in school (0.71)</li>
        <li>I can learn to perform a new kind of job that I haven&#x27;t tried before (0.60)</li>
        <ul>
          <li><i>Originally assigned to Adaptability</i></li>
        </ul>
        <li>I end up feeling clueless about what others are talking about at work (-0.55)</li>
        <li>I&#x27;ve done well at exams in school (0.53)</li>
        <li>I am quick at reading big, advanced books (0.52)</li>
        <li>I avoid voicing my disagreement at work if everyone else thinks we should do something one way (-0.52)</li>
        <ul>
          <li><i>Originally assigned to Conformity</i></li>
        </ul>
        <li>When I try to learn new skills for work, I keep doing things wrong (-0.52)</li>
        <li>At work I avoid coming up with new methods, and instead just copy old ones that have worked before (-0.50)</li>
        <ul>
          <li><i>Originally assigned to Creativity</i></li>
        </ul>
        <li>I try to seem in control during emergencies (0.46)</li>
        <ul>
          <li><i>Originally assigned to Self-Control</i></li>
        </ul>
        <li>I don&#x27;t understand how to play board games or card games (-0.46)</li>
        <li>At work, I often end up providing instruction to coworkers (0.44)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>My choice of career was a mistake</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/intellect.png" width="1000" alt="Intellect. Understanding things quickly correlates 0.65 with grasping difficult topics at school and 0.59 with handling lots of information.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Sociability</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am sociable (0.84)</li>
        <li>I usually like to spend my free time with people (0.73)</li>
        <li>If I&#x27;m at a party where I don&#x27;t know many people, I often spend a lot of time by myself, rather than striking up conversation (-0.73)</li>
        <ul>
          <li><i>Originally assigned to Charisma</i></li>
        </ul>
        <li>I avoid company (-0.70)</li>
        <li>I don&#x27;t know how to do smalltalk (-0.62)</li>
        <li>I have groups of people (outside of work) that I regularly meet up with (0.59)</li>
        <li>I accidentally tend to make bad first impressions because I am awkward (-0.59)</li>
        <ul>
          <li><i>Originally assigned to Charisma</i></li>
        </ul>
        <li>I like to dance with people at parties (0.55)</li>
        <li>If nobody is talking to me at a social event, I will often bring up a relatable topic (such as politics or the weather) to begin conversation (0.54)</li>
        <ul>
          <li><i>Originally assigned to Attention-Seeking</i></li>
        </ul>
        <li>I feel I have friends that I can rely on for support (0.49)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I don&#x27;t feel the need to arrange any elaborate events to go to in my free time (-0.45)</li>
        <ul>
          <li><i>Originally assigned to Easy-Goingness</i></li>
        </ul>
        <li>I dislike surprise parties (-0.44)</li>
        <ul>
          <li><i>Originally assigned to Impulsivity</i></li>
        </ul>
        <li>I would feel uncomfortable about asking for assistance in a supermarket (-0.41)</li>
        <ul>
          <li><i>Originally assigned to Anxiety</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I love doing presentations of topics that interest me to crowds of people</li>
        <li>I find teamwork to be a effective way to learn new skills</li>
        <li>I enjoy cooking food for other people</li>
        <li>I&#x27;d find it a bothersome to go with a friend to an activity that I am not interested in</li>
        <li>I use headphones to avoid having people try to start conversations with me</li>
        <li>I have been bullied in school</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/sociability.png" width="1000" alt="Sociability correlates 0.60 with spending free time with others and −0.61 with avoiding company.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Emotional Stability</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am emotionally stable (0.85)</li>
        <li>I get overwhelmed by emotions (-0.79)</li>
        <li>I think that my moods don&#x27;t change more than most people&#x27;s do (0.68)</li>
        <li>I go from happy to suddenly quite sad if a minor part of my daily routine goes wrong (-0.64)</li>
        <li>I believe I have the ability to cope with whatever problems life throws at me (0.64)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I feel that I am a burden on my loved ones (-0.63)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I can stay stable and composed while coming up with solutions to urgent problems at work, even if my coworkers are worried and panicking (0.59)</li>
        <li>I&#x27;m anxious about whether my friends secretly dislike me (-0.58)</li>
        <ul>
          <li><i>Originally assigned to Anxiety</i></li>
        </ul>
        <li>I can calmly deal with bureaucracy in emergency situations (0.46)</li>
        <li>I am bad at saving money (-0.43)</li>
        <ul>
          <li><i>Originally assigned to Self-Control</i></li>
        </ul>
        <li>If someone is trying to manipulate someone close to me, then I can stay calm while unravelling the lies (0.43)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I can easily tolerate being around toxic people</li>
        <li>If someone I hold dear does something that upsets me, then I can end up assuming that they want to hurt me, when more likely it was an accident</li>
        <li>I have had a dramatic breakup where my relationship with someone was totally destroyed and I hated them afterwards</li>
        <li>I suddenly become quite excited if a minor part of my plan goes better than expected</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/emotionalstability.png" width="1000" alt="Emotional stability correlates −0.64 with feeling overwhelmed by emotions and 0.63 with having steady moods.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Authoritarianism</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I respect authority (0.77)</li>
        <li>I believe that it is important that everyone respects the law (0.68)</li>
        <li>I think the police are terrible (-0.67)</li>
        <li>I believe that laws ought to be strongly enforced (0.65)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>I rebel against authority (-0.63)</li>
        <li>I believe that we should be tough on crime (0.61)</li>
        <li>I respect the hierarchy at my workplace (0.55)</li>
        <li>Children ought to be empowered to be more independent and know their rights (-0.48)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>I do not trust conservative politicians (-0.43)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>I respected teachers in school (0.42)</li>
        <ul>
          <li><i>Originally assigned to Conformity</i></li>
        </ul>
        <li>I believe we must reduce immigration (0.41)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>I have the standard goals in life: get married and have children and my own home (0.39)</li>
        <ul>
          <li><i>Originally assigned to Conformity</i></li>
        </ul>
        <li>If I feel a rule is bad then I will deliberately violate it out of principle (-0.38)</li>
        <li>I take part in leftist political marches and protests (-0.38)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>If I saw someone do a minor violation of a policy at work, I would make sure to report them (0.36)</li>
        <ul>
          <li><i>Originally assigned to Honesty</i></li>
        </ul>
        <li>I was well-behaved in school (0.36)</li>
        <ul>
          <li><i>Originally assigned to Sensation-Seeking</i></li>
        </ul>
        <li>I would never quit my job before having a new job ready (0.35)</li>
        <ul>
          <li><i>Originally assigned to Impulsivity</i></li>
        </ul>
        <li>I think it is important to pay good attention to training in following rules and regulations at work (0.35)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I would never text while driving</li>
        <li>I broke the rules the government had set for preventing COVID spread</li>
        <li>I&#x27;ve protested against getting poor grades in school that I&#x27;ve felt were unfair</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/authoritarianism.png" width="1000" alt="Authoritarianism. Respect for authority goes with support for enforcing laws and negatively with rebellion and unfavorable views of police.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Attention-Seeking</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I hate being the center of attention (-0.78)</li>
        <li>I seek attention (0.66)</li>
        <li>I don&#x27;t like the attention I get at big parties like my birthdays or my wedding (-0.66)</li>
        <li>I put on a show to impress people (0.63)</li>
        <li>I love doing presentations of topics that interest me to crowds of people (0.59)</li>
        <ul>
          <li><i>Originally assigned to Sociability</i></li>
        </ul>
        <li>I am afraid of participating in events where a lot of people would be looking at me perform (-0.57)</li>
        <li>When I&#x27;m feeling happy, I love talking about how great everything is going (0.40)</li>
        <ul>
          <li><i>Originally assigned to Emotional Expressiveness</i></li>
        </ul>
        <li>In groups, if someone is telling a story about themselves, then I will often bring up relevant personal experiences and start telling my own story (0.37)</li>
        <li>I dress in a modest manner (-0.37)</li>
        <ul>
          <li><i>Originally assigned to Conservatism</i></li>
        </ul>
        <li>When I organize events, I find it important to emphasize to people that it was me who planned the event (0.36)</li>
        <li>I exaggerate stories about myself to make them more exciting (0.30)</li>
        <ul>
          <li><i>Originally assigned to Honesty</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I try to moderate my mood so people will find me more exciting and pay attention to me</li>
        <li>If nobody is talking to me at a social event, I will often bring up a relatable topic (such as politics or the weather) to begin conversation</li>
        <li>If I&#x27;m out in public and my companions start acting weird and silly, I would worry people are judging me</li>
        <li>I find it embarrassing to be praised for my achievements/abilities</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/attentionseeking.png" width="1000" alt="Attention-seeking. Disliking the spotlight correlates −0.56 with seeking attention and 0.60 with not wanting a big birthday or wedding celebration.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Anxiety</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I worry about things (0.82)</li>
        <li>I am an anxious person (0.80)</li>
        <li>I panic easily (0.79)</li>
        <li>I feel that I am a burden on my loved ones (0.69)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I&#x27;m anxious about whether my friends secretly dislike me (0.65)</li>
        <li>I believe I have the ability to cope with whatever problems life throws at me (-0.65)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I go from happy to suddenly quite sad if a minor part of my daily routine goes wrong (0.61)</li>
        <ul>
          <li><i>Originally assigned to Emotional Stability</i></li>
        </ul>
        <li>I think that even if I do badly at a big exam or job interview, I will still have lots of good opportunities in life (-0.59)</li>
        <li>I can stay stable and composed while coming up with solutions to urgent problems at work, even if my coworkers are worried and panicking (-0.56)</li>
        <ul>
          <li><i>Originally assigned to Emotional Stability</i></li>
        </ul>
        <li>I accidentally tend to make bad first impressions because I am awkward (0.50)</li>
        <ul>
          <li><i>Originally assigned to Charisma</i></li>
        </ul>
        <li>I worry that people will judge me if I laugh too hard (0.47)</li>
        <ul>
          <li><i>Originally assigned to Humor</i></li>
        </ul>
        <li>I spend time on social media, looking at successful people and feeling envious of how well they are doing (0.43)</li>
        <ul>
          <li><i>Originally assigned to Well-Being</i></li>
        </ul>
        <li>I get frustrated when I can&#x27;t figure out a problem at work (0.40)</li>
        <ul>
          <li><i>Originally assigned to Irritability</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I would feel uncomfortable about asking for assistance in a supermarket</li>
        <li>I am worried about my family members when they get sick</li>
        <li>I stress about making sure that my house is fine when holding an event for my family</li>
        <li>I avoid learning about bad stuff happening on the other side of the globe that will never affect me personally</li>
        <li>If I get lost, I like thinking of it as being an adventure</li>
        <li>If part of my home (e.g. plumbing) was old and needed replacement, I would feel confident in handling that</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/anxiety.png" width="1000" alt="Anxiety. Worrying correlates 0.71 with self-described anxiety and 0.59 with feeling lonely.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Emotional Expressiveness</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I express my emotions (0.77)</li>
        <li>I reveal little about myself (-0.68)</li>
        <li>I find it physically difficult to show emotions; my expression just naturally tends toward a neutral state (-0.63)</li>
        <li>I express myself easily (0.62)</li>
        <li>I feel that I ought to fix my own problems, rather than telling other people about them (-0.38)</li>
        <li>If someone asks &quot;How are you?&quot;, I will answer honestly even when I am feeling bad (0.35)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>When I get angry at people, I scream and jump rather than being quietly angry</li>
        <li>When I&#x27;m feeling happy, I love talking about how great everything is going</li>
        <li>I enjoy writing texts that describe a scene with a clear mood</li>
        <li>If someone is treating me in a way that I am uncomfortable with, then I am capable of explaining what bothers me to them</li>
        <li>I would find it scary and embarrassing to cry at a funeral</li>
        <li>Sometimes I try to debate something in a detached way while my debate partner ends up very emotional and upset about it</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/emotionalexpressiveness.png" width="1000" alt="Emotional expressiveness correlates −0.56 with difficulty showing emotions and −0.53 with revealing little about oneself.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Humor</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am humorous (0.83)</li>
        <li>I seldom joke around (-0.76)</li>
        <li>I laugh a lot (0.69)</li>
        <li>I use humor for coping with tough things (0.69)</li>
        <li>I like to watch comedy films and/or stand-up comedy (0.42)</li>
        <li>I am often sarcastic and make fun of myself and others (0.41)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I often play silly pranks on people close to me</li>
        <li>I worry that people will judge me if I laugh too hard</li>
        <li>I feel that people excessively use humor to distract from serious problems</li>
        <li>I think that most supposedly funny stuff that people share is not really that funny</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/humor.png" width="1000" alt="Humor. Describing oneself as humorous correlates −0.61 with seldom joking and 0.56 with laughing a lot.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Honesty</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I tell a lot of lies (-0.72)</li>
        <li>I cheat to get ahead (-0.72)</li>
        <li>I tell the truth (0.64)</li>
        <li>I would cheat on an exam if it is difficult and hard (-0.62)</li>
        <li>I wouldn&#x27;t steal money from rich people, even if I could get away with it (0.56)</li>
        <li>I exaggerate stories about myself to make them more exciting (-0.47)</li>
        <li>If a shop makes a mistake that gets me my things cheaper, I make sure to inform them so I can pay them what they deserve (0.41)</li>
        <li>I&#x27;ve lied to avoid having my parents be overprotective of me (-0.35)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>If I saw someone do a minor violation of a policy at work, I would make sure to report them</li>
        <li>I admit when I cause problems at work, even if I worry I may end up getting fired for it</li>
        <li>If someone gives me a gift that ends up useless, I would pretend the gift is good so the giver feels useful</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/honesty.png" width="1000" alt="Honesty. Frequent lying correlates −0.62 with telling the truth. Cheating to get ahead correlates 0.59 with willingness to cheat on an exam.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Creativity</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am creative (0.75)</li>
        <li>I have a vivid imagination (0.65)</li>
        <li>I am bad at coming up with fictional stories (-0.64)</li>
        <li>I am able to come up with new and different ideas (0.62)</li>
        <li>I am good at creating visualizations that help people understand a concept (0.38)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>When I have a puzzling problem at work, I am good at analyzing it to find a fixable root cause</li>
        <li>I have a hobby of creating decorations for my home</li>
        <li>I like making making quizzes/games or planning adventures/trips for people</li>
        <li>At work I avoid coming up with new methods, and instead just copy old ones that have worked before</li>
        <li>I don&#x27;t feel I can come up with many good ideas when brainstorming with a group of people</li>
        <li>I was better at math than humanities at school</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/creativity.png" width="1000" alt="Creativity correlates 0.53 with generating new ideas, 0.48 with vivid imagination and 0.32 with creating explanatory visuals.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Industriousness</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I often feel too lazy to clean my house (-0.73)</li>
        <li>I don&#x27;t have the energy to tidy up my living place (-0.69)</li>
        <ul>
          <li><i>Originally assigned to Orderliness</i></li>
        </ul>
        <li>I start tasks right away (0.67)</li>
        <li>I neglect my duties (-0.67)</li>
        <li>Sometimes when trying to do a task, I can end up spending a long time just staring while not getting anything done (-0.55)</li>
        <li>I work hard (0.50)</li>
        <li>If I have a task at work that I know is going to involve a lot of bureaucracy, I will likely procrastinate on it (-0.43)</li>
        <li>I can&#x27;t stand working with lazy people (0.42)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>If I notice that someone at work has a problem, I love going in and seeing if I can help fix it</li>
        <li>I put in extra thought or practice in my spare time for team games to avoid being the weak link in the team</li>
        <li>I feel that if I do not work hard enough, then that is going to screw over others</li>
        <li>At work, I try to do my tasks extra slowly or avoid saying when I&#x27;m done, to avoid being assigned more tasks</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/industriousness.png" width="1000" alt="Industriousness. The two items about putting off housework correlate 0.72, much more strongly than either correlates with working hard.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Self-Control</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I easily resist temptations (0.73)</li>
        <li>I have good self-control (0.66)</li>
        <li>I rarely overindulge (0.62)</li>
        <li>I have a hard time controlling my diet (-0.57)</li>
        <li>I am bad at saving money (-0.49)</li>
        <li>I make sexual mistakes because I get too horny (-0.35)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>If I think my friends are doing something stupid, I can easily resist peer pressure to join in</li>
        <li>If I have a deadline at work, I can work overtime and cancel my commitments in my free time to ensure I make it</li>
        <li>I try to seem in control during emergencies</li>
        <li>I avoid drinking excessive amounts of alcohol</li>
        <li>I can&#x27;t stop myself from constantly checking social media</li>
        <li>I stay up at night for longer than I feel I should</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/selfcontrol.png" width="1000" alt="Self-control. Resisting temptation correlates 0.59 with general self-control and 0.45 with rarely overindulging.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Compassion</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am concerned about others (0.81)</li>
        <li>I am compassionate (0.77)</li>
        <li>I am sensitive to the needs of others (0.72)</li>
        <li>I think about where conversations are going so that I can steer them towards everyone feeling comfortable and sharing their perspective (0.53)</li>
        <ul>
          <li><i>Originally assigned to Charisma</i></li>
        </ul>
        <li>I am worried about my family members when they get sick (0.52)</li>
        <ul>
          <li><i>Originally assigned to Anxiety</i></li>
        </ul>
        <li>I feel uncomfortable if my friends are unhappy (0.47)</li>
        <li>If people can&#x27;t pay back their debts, then it&#x27;s their own fault and I don&#x27;t feel bad for consequences that might befall them (-0.45)</li>
        <li>If I notice that someone at work has a problem, I love going in and seeing if I can help fix it (0.41)</li>
        <ul>
          <li><i>Originally assigned to Industriousness</i></li>
        </ul>
        <li>I show support to people who feel concerned about catching diseases (0.39)</li>
        <li>I give things to homeless people (0.37)</li>
        <li>I feel that if I do not work hard enough, then that is going to screw over others (0.33)</li>
        <ul>
          <li><i>Originally assigned to Industriousness</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I know how to make sad people feel happier after they&#x27;ve lost someone close to them</li>
        <li>If someone asked for feedback about food they were proud of making, and I didn&#x27;t like the food, I&#x27;d tell them it sucks</li>
        <li>If people seem upset, I try to figure out whether they have a real problem or are just being dramatic</li>
        <li>If the pet of someone close to me had run away, I might joke that it could have been run over by a car</li>
        <li>If people don&#x27;t want to date me, it&#x27;s usually because they are shallow assholes</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/compassion.png" width="1000" alt="Compassion. Concern for others correlates 0.59 with describing oneself as compassionate but only 0.15 with giving to homeless people.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Introspection</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I love to reflect on things (0.72)</li>
        <li>I try to understand myself (0.62)</li>
        <li>I like to get lost in thought (0.59)</li>
        <li>If I don&#x27;t understand an event, I will try a lot to figure out what happened - why people did what they did (0.57)</li>
        <li>If I have a strong emotional reaction to something, I keep thinking about why until I come up with an explanation (0.47)</li>
        <li>I try to think about how I could improve my abilities (0.45)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I am often thinking back to past times that I found enjoyable</li>
        <li>I don&#x27;t believe it&#x27;s worth thinking about things you can&#x27;t change</li>
        <li>I avoid thinking about past experiences when they make me feel sad or embarrassed</li>
        <li>I believe that introspecting too much can damage your psyche</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/introspection.png" width="1000" alt="Introspection. Enjoying reflection correlates 0.46 with getting lost in thought. All six items correlate positively.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Impulsivity</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I am impulsive (0.77)</li>
        <li>I make rash decisions (0.74)</li>
        <li>I impulsively end up making reservations or buying tickets to things without thinking through the best time or place to do it (0.51)</li>
        <li>When going out to stores I usually end up buying something I don&#x27;t need (0.43)</li>
        <li>I stop to think things over before doing anything (-0.43)</li>
        <li>I was well-behaved in school (-0.40)</li>
        <ul>
          <li><i>Originally assigned to Sensation-Seeking</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>Sometimes I do random physical things such as jumping around</li>
        <li>I agree to tasks at work before figuring out all the details such as my responsibilities or the deadlines</li>
        <li>I would never quit my job before having a new job ready</li>
        <li>Before I get started working on a task, I make sure to gather all the things I need for the task</li>
        <li>Before leaving my home, I make sure to check the traffic, weather forecasts, and other things that might need to be taken into account</li>
        <li>I dislike surprise parties</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/impulsivity.png" width="1000" alt="Impulsivity correlates 0.64 with rash decisions, 0.43 with unplanned purchases and −0.27 with thinking before acting.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Trust</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I feel that most people can&#x27;t be trusted (-0.84)</li>
        <li>I trust people (0.81)</li>
        <li>I think you&#x27;ve got to have low expectations of others, as otherwise they will let you down (-0.64)</li>
        <ul>
          <li><i>Originally assigned to Easy-Goingness</i></li>
        </ul>
        <li>I think people will never help you unless it benefits themselves somehow (-0.48)</li>
        <li>I believe that people are basically moral (0.38)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I believe that if I lend money to my friends, they would pay me back when it is feasible</li>
        <li>I trust that my coworkers will be qualified to do their jobs, even when I haven&#x27;t seen them work</li>
        <li>I trust children when they say they have a problem or need help</li>
        <li>If someone comes to me with a problem that they need help on, I trust them to have provided accurate and relevant information for me to help them</li>
        <li>I think my potential dating partners secretly have horribly judgemental thoughts about me, even if they pretend to be nice</li>
        <li>I think companies contaminate their food with chemicals that they don&#x27;t put on the labels</li>
        <li>Police usually have to deal with dishonest criminals, who will say anything to slip out of the law</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/trust.png" width="1000" alt="Trust. Trusting people correlates −0.73 with believing most people cannot be trusted and 0.37 with believing people are basically moral.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Irritability</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I get angry easily (0.86)</li>
        <li>I seldom get mad (-0.79)</li>
        <li>I am irritable (0.71)</li>
        <li>When I get angry at people, I scream and jump rather than being quietly angry (0.50)</li>
        <ul>
          <li><i>Originally assigned to Emotional Expressiveness</i></li>
        </ul>
        <li>I get angry about politics (0.35)</li>
        <ul>
          <li><i>Originally assigned to Easy-Goingness</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I can&#x27;t stand the sound of another person chewing</li>
        <li>I get frustrated when I can&#x27;t figure out a problem at work</li>
        <li>I&#x27;d get angry at my family if they got sick</li>
        <li>I get very annoyed if buses/trains are cancelled and I have to wait a long time as a result</li>
        <li>If a company I ordered something from has a delay, I&#x27;m fine with waiting a bit, as long as I still get my order</li>
        <li>If people at work mess up, I&#x27;d always have patience with helping them repair the problem and improve themselves</li>
        <li>If people I am close with confront me about something, I&#x27;d usually take the blame, even if I don&#x27;t think it is my fault</li>
        <li>I have had a long, close relationship with someone who often took terrible advantage of me</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/irritability.png" width="1000" alt="Irritability. Getting angry easily correlates −0.71 with seldom getting mad and only 0.26 with anger about politics.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Sensation-Seeking</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I seek adventure (0.83)</li>
        <li>I seek excitement (0.81)</li>
        <li>I like to dance with people at parties (0.57)</li>
        <ul>
          <li><i>Originally assigned to Sociability</i></li>
        </ul>
        <li>I love dangerous situations (0.54)</li>
        <li>I go out of my way to find shared things to talk about with people I want to befriend (0.51)</li>
        <ul>
          <li><i>Originally assigned to Charisma</i></li>
        </ul>
        <li>If I get lost, I like thinking of it as being an adventure (0.44)</li>
        <ul>
          <li><i>Originally assigned to Anxiety</i></li>
        </ul>
        <li>I enjoy cooking food for other people (0.40)</li>
        <ul>
          <li><i>Originally assigned to Sociability</i></li>
        </ul>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I enjoy looking down at the ground from dizzyingly high places</li>
        <li>I like physically intense sports</li>
        <li>I find it exciting when people are loudly arguing with each other</li>
        <li>I have had sex outdoors</li>
        <li>Rollercoasters make me afraid of getting maimed</li>
        <li>I try to avoid drunk people when I&#x27;m outside, as they seem risky to be around</li>
        <li>I wouldn&#x27;t dare to put a lot of money in a risky investment</li>
        <li>I was well-behaved in school</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/sensationseeking.png" width="1000" alt="Sensation-seeking. Seeking adventure and excitement correlate 0.70. No other pair exceeds 0.45.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Perfectionism</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I want every detail to be taken care of (0.65)</li>
        <li>I want everything to be perfect (0.65)</li>
        <li>I am hard to satisfy (0.26)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I think that imperfect work might get me fired</li>
        <li>I try to make sure that my appearance (hair, outfit, etc.) is perfect</li>
        <li>I experiment with recipes to optimize them to be as perfectly delicious as possible</li>
        <li>I spend money to come up with the perfect storage systems</li>
        <li>At work, it is more important that I get as much done as possible than that all the details are perfect</li>
        <li>I cannot be bothered to ensure that my house looks perfect</li>
        <li>I don&#x27;t mind being second place in games</li>
        <li>I don&#x27;t consider it sloppy if people let some details be imperfect</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/perfectionism.png" width="1000" alt="Perfectionism. Wanting every detail handled and wanting everything perfect correlate 0.57. Both correlate only about 0.20 with being hard to satisfy.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Conformity</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I like to be thought of as a normal kind of person (0.64)</li>
        <li>I see myself as an average person (0.60)</li>
        <li>I am conformist (0.49)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I have the standard goals in life: get married and have children and my own home</li>
        <li>I trust the government to know what to do about epidemics</li>
        <li>I avoid voicing my disagreement at work if everyone else thinks we should do something one way</li>
        <li>I respected teachers in school</li>
        <li>I wear unusual clothes to work</li>
        <li>I have a deal to make my working times unusually flexible</li>
        <li>I keep things in my home that others find creepy (e.g. animal skeletons or spiders)</li>
        <li>I am interested in spirituality that happens outside of traditional religions</li>
        <li>I am not a religious person</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/conformity.png" width="1000" alt="Conformity. Wanting to be seen as normal correlates 0.49 with seeing oneself as average and 0.40 with identifying as a conformist.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Adaptability</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I prefer variety to routine (0.31)</li>
        <li>I am adaptable (0.30)</li>
        <li>I dislike changes (0.02)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>I can learn to perform a new kind of job that I haven&#x27;t tried before</li>
        <li>I can easily adapt to living in foreign cultures</li>
        <li>If I have to speak about some topic, I can quickly figure out the key points and prepare a presentation with short notice</li>
        <li>If I&#x27;m missing some ingredients for a meal I&#x27;m cooking, then I can improvise an alternative</li>
        <li>I have a strict morning routine that I can&#x27;t stand breaking</li>
        <li>I can&#x27;t deal with if a friend cancels an event we had planned</li>
        <li>I often re-watch TV shows or re-read stories</li>
        <li>I find it bothersome to deal with new requirements about how to be eco-friendly</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/adaptability.png" width="1000" alt="Adaptability correlates 0.34 with preferring variety and −0.40 with disliking change.">
        </figure>
      </div>
    </div>
</details>

<details>
  <summary>Easy-Goingness</summary>
    <div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;">
      <strong>Item Loadings</strong>
      <ul>
        <li>I have a slow pace to my life (0.51)</li>
        <li>I hang around doing nothing (0.48)</li>
        <li>I take it easy (0.25)</li>
      </ul>
      <strong>Missing Items</strong>
      <ul>
        <li>In the evening I tend to relax and watch some videos/TV</li>
        <li>I don&#x27;t feel the need to arrange any elaborate events to go to in my free time</li>
        <li>I think it is best to take it easy about exams and interviews, rather than worrying a bunch about doing it right</li>
        <li>I think you&#x27;ve got to have low expectations of others, as otherwise they will let you down</li>
        <li>I get angry about politics</li>
        <li>I have a stressful job</li>
        <li>I don&#x27;t feel like I should have breaks at work unless I&#x27;ve &quot;earned&quot; them by finishing something productive</li>
        <li>I spent a lot of effort on parenting</li>
      </ul>
      <strong>Item Correlation Matrix</strong>
      <div style="text-align: center;">
        <figure>
          <img src="/assets/images/tpt/improved-factors/easygoingness.png" width="1000" alt="Easy-goingness. A slow pace of life correlates 0.44 with doing nothing but only 0.21 with taking it easy.">
        </figure>
      </div>
    </div>
</details>

## Implications

While reassigning the items makes the factors clearer, it also raises concerns about personality tests in general. According to Tailcalled, the concrete items were derived by first giving the [SPI-81-27&5](https://www.sapa-project.org/research/SPI/SPIforms/SPI_81_27_&_5_v1_1.pdf) test to people and then asking those who scored high or low on various traits to describe examples of how they could be said to possess (or not possess) those traits. Those responses were then turned into a second personality test consisting of more concrete behaviors.

Given this, the fact that so many items do not load on their assigned factors is concerning. The reason measuring personality is useful is that it lets us predict behavior. If there are no behaviors that can be predicted by a personality trait, why does the trait matter at all?

A reasonable assumption is that when someone responds to an abstract item (such as "I appreciate art"), they think about whether they exhibit specific behaviors, such as visiting art galleries, associating art with snobbery, or creating decorations. Depending on how strongly they exhibit such behaviors, they decide whether they agree or disagree with the statement.

For a trait like Art Appreciation, this process seems to work well. You ask people who agree with "I appreciate art" what exactly they mean, and they give answers like visiting art galleries or enjoying looking at art. When we look at responses to the concrete-item test, those behaviors correlate strongly with one another and with the corresponding abstract items. People who visit art galleries also tend to enjoy looking at art, which is good and expected.

But for a trait like Easy-Goingness, something appears to have gone wrong. People who score highly on Easy-Goingness (where an abstract item might look like "I take it easy") give examples such as not spending much effort on parenting, not getting angry about politics, or watching TV in the evenings. Yet these behaviors do not seem to correlate very well with one another. This implies that when people think about a statement such as "I take it easy", they may all be thinking about different, unrelated things.

In this sense, traits like Art Appreciation, (Political) Conservatism, or Charisma seem real: when asked about them, people appear to have roughly the same idea of what they mean. Traits like Easy-Goingness, Adaptability, or Conformity seem much less real: everyone has a different idea of what they mean. More work to determine which personality traits are real, and to better reify the less real ones, seems warranted.

[^reassignment]: To reassign the items, I fit a model in which items load on all factors. The item loadings have a spike-and-slab prior, and I count an item as assigned to a factor if its posterior loading on that factor has an absolute value greater than or equal to 0.10.

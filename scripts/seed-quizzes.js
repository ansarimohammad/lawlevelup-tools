import { connectToDatabase } from '../lib/mongodb.js';
import Quiz from '../models/Quiz.js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const sampleQuizzes = [
  {
    title: 'Contract Law Basics',
    description: 'Test your knowledge of fundamental contract law principles and concepts.',
    subject: 'Contract Law',
    difficulty: 'Medium',
    isPublic: true,
    userId: process.env.ADMIN_USER_ID || 'user_example',
    userName: 'Law Level Up Admin',
    questions: [
      {
        question: 'What are the essential elements required for a valid contract?',
        options: [
          'Offer, acceptance, consideration, intention to create legal relations',
          'Offer, acceptance, payment, signature',
          'Promise, payment, performance, legal intent',
          'Written agreement, witnesses, signatures, seal'
        ],
        correctAnswer: 0,
        explanation: 'A valid contract requires an offer, acceptance, consideration (something of value exchanged), and an intention to create legal relations.'
      },
      {
        question: 'What is the "mailbox rule" in contract law?',
        options: [
          'Contracts sent by mail are not legally binding',
          'Acceptance is effective when posted, not when received',
          'Offers must be sent by registered mail to be valid',
          'Contract disputes must be resolved through postal arbitration'
        ],
        correctAnswer: 1,
        explanation: 'The mailbox rule (or postal rule) states that an acceptance becomes effective at the moment it is posted (dropped in the mailbox), not when it is received by the offeror.'
      },
      {
        question: 'What is consideration in contract law?',
        options: [
          'The act of thinking carefully before signing a contract',
          'A payment made to a lawyer for reviewing a contract',
          'Something of value exchanged between the parties',
          'The process of negotiating contract terms'
        ],
        correctAnswer: 2,
        explanation: 'Consideration refers to something of value that each party gives or promises to the other as part of the contract. It can be money, goods, services, or a promise to do or not do something.'
      },
      {
        question: 'Which of the following would likely make a contract voidable?',
        options: [
          'It was formed through mutual agreement',
          'It contains an illegal purpose',
          'It was formed under duress or undue influence',
          'It was properly executed by both parties'
        ],
        correctAnswer: 2,
        explanation: 'A contract formed under duress, undue influence, misrepresentation, or mistake may be voidable at the option of the victim. A contract with an illegal purpose would be void, not voidable.'
      },
      {
        question: 'What is the parol evidence rule in contract law?',
        options: [
          'Evidence from convicted criminals cannot be used in contract disputes',
          'Prior verbal agreements cannot contradict a written contract',
          'All contracts must be in writing to be enforceable',
          'Contract terms must be written in plain language'
        ],
        correctAnswer: 1,
        explanation: 'The parol evidence rule prevents parties from introducing extrinsic evidence of prior or contemporaneous oral agreements that contradict or modify the terms of a written contract intended to be the final and complete agreement.'
      }
    ]
  },
  {
    title: 'Criminal Law Essentials',
    description: 'A quiz covering the fundamental principles and concepts of criminal law.',
    subject: 'Criminal Law',
    difficulty: 'Easy',
    isPublic: true,
    userId: process.env.ADMIN_USER_ID || 'user_example',
    userName: 'Law Level Up Admin',
    questions: [
      {
        question: 'What is the difference between actus reus and mens rea?',
        options: [
          'Actus reus is a defense, mens rea is the crime',
          'Actus reus is the guilty act, mens rea is the guilty mind',
          'Actus reus applies to felonies, mens rea to misdemeanors',
          'Actus reus is intent, mens rea is the result'
        ],
        correctAnswer: 1,
        explanation: 'Actus reus refers to the physical act of committing the crime (the guilty act), while mens rea refers to the mental state or intent behind the act (the guilty mind).'
      },
      {
        question: 'Which of the following is NOT generally considered a justification defense?',
        options: [
          'Self-defense',
          'Necessity',
          'Intoxication',
          'Defense of others'
        ],
        correctAnswer: 2,
        explanation: 'Intoxication is typically considered an excuse defense (potentially negating mens rea), not a justification defense. Self-defense, necessity, and defense of others are justifications because they suggest the act was right or necessary under the circumstances.'
      },
      {
        question: 'What is the primary difference between murder and manslaughter?',
        options: [
          'Murder involves a weapon, manslaughter does not',
          'Murder is premeditated, manslaughter lacks premeditation or involves provocation',
          'Murder victims are adults, manslaughter victims are minors',
          'Murder is a federal crime, manslaughter is a state crime'
        ],
        correctAnswer: 1,
        explanation: 'The key distinction is intent and premeditation. Murder typically involves malice aforethought or premeditation, while manslaughter involves killing without premeditation or under circumstances of provocation or negligence.'
      },
      {
        question: 'What does "beyond a reasonable doubt" mean in a criminal trial?',
        options: [
          'The defendant must prove their innocence conclusively',
          'The prosecution must convince the jury with absolute certainty',
          'The prosecution must prove guilt to a high degree of certainty',
          'The judge must have no doubts about the verdict'
        ],
        correctAnswer: 2,
        explanation: '"Beyond a reasonable doubt" is the standard of proof in criminal cases, requiring the prosecution to prove the defendant\'s guilt to a high degree of certainty, though not absolute certainty. It is the highest standard of proof in the legal system.'
      },
      {
        question: 'What is the doctrine of "fruit of the poisonous tree"?',
        options: [
          'Evidence obtained through corrupt officials is inadmissible',
          'Evidence obtained through illegal means is inadmissible',
          'Testimony from unreliable witnesses cannot be used',
          'False confessions are excluded from trial'
        ],
        correctAnswer: 1,
        explanation: 'The "fruit of the poisonous tree" doctrine holds that evidence obtained through illegal means (the poisonous tree), such as an illegal search, cannot be used in court, nor can evidence derived from that illegal evidence (the fruit).'
      }
    ]
  },
  {
    title: 'Constitutional Law Fundamentals',
    description: 'Test your knowledge of constitutional principles, rights, and landmark cases.',
    subject: 'Constitutional Law',
    difficulty: 'Hard',
    isPublic: true,
    userId: process.env.ADMIN_USER_ID || 'user_example',
    userName: 'Law Level Up Admin',
    questions: [
      {
        question: 'Which amendment protects against unreasonable searches and seizures?',
        options: [
          'First Amendment',
          'Fourth Amendment',
          'Fifth Amendment',
          'Eighth Amendment'
        ],
        correctAnswer: 1,
        explanation: 'The Fourth Amendment protects citizens from unreasonable searches and seizures by the government and requires warrants to be supported by probable cause.'
      },
      {
        question: 'What was the significance of Marbury v. Madison (1803)?',
        options: [
          'It established the right to an attorney',
          'It prohibited racial segregation in schools',
          'It established judicial review',
          'It defined interstate commerce'
        ],
        correctAnswer: 2,
        explanation: 'Marbury v. Madison established the principle of judicial review, allowing the Supreme Court to invalidate laws that conflict with the Constitution, fundamentally shaping the role of the judiciary in the U.S. government.'
      },
      {
        question: 'Under what doctrine does the Supreme Court avoid ruling on political questions?',
        options: [
          'Stare decisis',
          'Judicial restraint',
          'Political question doctrine',
          'Separation of powers'
        ],
        correctAnswer: 2,
        explanation: 'The political question doctrine holds that certain questions are political in nature and should be resolved by the political branches (executive or legislative) rather than by the judiciary.'
      },
      {
        question: 'Which level of scrutiny is applied to laws that discriminate based on race?',
        options: [
          'Rational basis review',
          'Intermediate scrutiny',
          'Strict scrutiny',
          'No scrutiny'
        ],
        correctAnswer: 2,
        explanation: 'Strict scrutiny is applied to laws that discriminate based on race or other suspect classifications. Under strict scrutiny, the law must be narrowly tailored to serve a compelling governmental interest.'
      },
      {
        question: 'What constitutional principle did the Supreme Court apply in United States v. Lopez (1995)?',
        options: [
          'Limits on Congress\'s Commerce Clause power',
          'Presidential immunity from prosecution',
          'State sovereign immunity',
          'Separation of church and state'
        ],
        correctAnswer: 0,
        explanation: 'In United States v. Lopez, the Supreme Court struck down the Gun-Free School Zones Act, ruling that Congress had exceeded its Commerce Clause authority by regulating an activity that did not substantially affect interstate commerce.'
      }
    ]
  }
];

async function seedQuizzes() {
  try {
    // Connect to the database
    await connectToDatabase();
    
    console.log('Connected to MongoDB');
    
    // Check if there are already quizzes in the database
    const existingQuizzes = await Quiz.countDocuments();
    
    if (existingQuizzes > 0) {
      console.log(`Found ${existingQuizzes} existing quizzes. Skipping seeding.`);
      console.log('To re-seed, first delete existing quizzes.');
      process.exit(0);
    }
    
    // Insert sample quizzes
    const result = await Quiz.insertMany(sampleQuizzes);
    
    console.log(`Successfully seeded ${result.length} quizzes`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding quizzes:', error);
    process.exit(1);
  }
}

// Run the seed function
seedQuizzes(); 
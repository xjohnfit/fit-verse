// Fills the LOCAL dev database with sample data around one account.
//
//   npm run seed                    sample data for the default account
//   npm run seed -- <username>      move the sample data to another account (register it first)
//   npm run seed -- --bulk          the same, plus 1,000 random users
//   npm run seed -- --clear         remove the sample data
//
// Safe to run again: it replaces its own records and leaves yours alone.
import { createHash } from 'crypto';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';
import mongoose, { Types } from 'mongoose';
import CustomCategory from '../models/customCategoryModel';
import Exercise from '../models/exerciseModel';
import Message from '../models/messageModel';
import Notification from '../models/notificationModel';
import NutritionEntry from '../models/nutritionModel';
import Post from '../models/postModel';
import User from '../models/userModel';
import Workout from '../models/workoutModel';
import WorkoutTemplateFolder from '../models/workoutTemplateFolderModel';
import WorkoutTemplate from '../models/workoutTemplateModel';

// Hardcoded on purpose: this script must never reach the production database
const LOCAL_DB = 'mongodb://127.0.0.1:27017/fit-verse';
const DEFAULT_USERNAME = 'untrustworthyseed';
const PASSWORD = 'Password123!';
const BULK_USERS = 1000;
const TAG = 'sample-data'; // stored as `seed` on every record this script creates

// ---------- Sample content ----------

const people: [string, string, string, string, number, number][] = [
    ['Maya Torres', 'mayalifts', 'female', 'build-muscle', 165, 142],
    ['Marcus Reed', 'marcusreed', 'male', 'build-muscle', 183, 205],
    ['Priya Shah', 'priyaruns', 'female', 'maintain', 160, 124],
    ['Diego Alvarez', 'diegoalv', 'male', 'lose-weight', 175, 198],
    ['Hannah Kim', 'hannahkim', 'female', 'maintain', 168, 135],
    ['Owen Clarke', 'owenclarke', 'male', 'build-muscle', 188, 214],
    ['Zoe Bennett', 'zoemoves', 'female', 'lose-weight', 170, 158],
    ['Andre Wilson', 'andrewilson', 'male', 'maintain', 180, 182],
    ['Sofia Rossi', 'sofiarossi', 'female', 'build-muscle', 163, 130],
    ['Liam Murphy', 'liammurphy', 'male', 'lose-weight', 178, 210],
    ['Nina Petrova', 'ninap', 'female', 'maintain', 172, 140],
    ['Caleb Foster', 'calebfoster', 'male', 'build-muscle', 185, 176],
    ['Amara Okafor', 'amarafit', 'female', 'build-muscle', 169, 151],
    ['Tom Becker', 'tombecker', 'male', 'maintain', 181, 188],
    ['Grace Liu', 'graceliu', 'female', 'lose-weight', 158, 137],
];

// author, days ago, hours ago, text, Unsplash photo id, likes, comments
const postRows: [string, number, number, string, string | null, number, [string, string][]][] = [
    [
        'marcusreed',
        0,
        2,
        'New deadlift PR this morning. 405 moved better than 385 did last month.',
        '1517836357463-d25dfeac3438',
        11,
        [
            ['mayalifts', 'Huge! What was your warm-up?'],
            ['owenclarke', '405 club, welcome 👏'],
        ],
    ],
    [
        'priyaruns',
        0,
        6,
        'Easy 5 miles with the crew before work. Cold start, great finish.',
        '1552674605-db6ffd4facb5',
        8,
        [['hannahkim', 'Save me a spot on Thursday']],
    ],
    [
        'mayalifts',
        0,
        11,
        'Meal prep is done for the week. Salmon, eggs, corn and way too much cabbage.',
        '1546069901-ba9599a7e63c',
        9,
        [
            ['zoemoves', 'Recipe please!'],
            ['mayalifts', 'Sending it tonight'],
        ],
    ],
    [
        'owenclarke',
        1,
        3,
        'Empty gym, full rack. Best time of the day.',
        '1534438327276-14e5300c3a48',
        6,
        [],
    ],
    [
        'hannahkim',
        1,
        9,
        'Reminder that rest days count. Took a long walk and called it training.',
        null,
        7,
        [['andrewilson', 'Needed to hear this today']],
    ],
    [
        'diegoalv',
        2,
        1,
        'Down 12 lbs since October. Slow and steady, no crash diets.',
        null,
        13,
        [
            ['marcusreed', 'Proud of you man'],
            ['priyaruns', 'Amazing progress!'],
            ['zoemoves', 'This is so motivating'],
        ],
    ],
    [
        'zoemoves',
        2,
        8,
        'Core day. The last set of crunches was personal.',
        '1571019613454-1cb2f99b2d8b',
        5,
        [['mayalifts', '😂 felt that']],
    ],
    [
        'andrewilson',
        3,
        4,
        'Stairs instead of the treadmill today. My calves have filed a complaint.',
        '1476480862126-209bfaa8edc8',
        4,
        [],
    ],
    [
        'priyaruns',
        4,
        5,
        'Post-run lunch. Eggs, kale, avocado and a lot of radish.',
        '1490645935967-10de6ba17061',
        6,
        [['sofiarossi', 'That looks so good']],
    ],
    [
        'marcusreed',
        5,
        7,
        'Dumbbell work to finish chest day. Incline 3x10, then done.',
        '1583454110551-21f2fa2afe61',
        5,
        [],
    ],
    [
        'hannahkim',
        6,
        2,
        'Mobility class was harder than any leg day I have done this month.',
        '1518611012118-696072aa579a',
        8,
        [
            ['ninap', 'Which studio is this?'],
            ['hannahkim', 'The one on 5th, Tuesdays at 6'],
        ],
    ],
    [
        'owenclarke',
        8,
        5,
        'What is everyone running for a split in the new year? Thinking about push / pull / legs again, but four days a week is what I can realistically keep up with. Open to ideas from anyone who trains around a full-time job.',
        null,
        6,
        [
            ['marcusreed', 'Upper / lower, four days. Never looked back.'],
            ['me', 'PPL here, three days some weeks and it still works'],
        ],
    ],
    ['sofiarossi', 3, 9, 'First unassisted pull-up!', null, 10, [['amarafit', 'YES 🎉']]],
    ['amarafit', 2, 10, 'Hit every session this month. 16 for 16.', null, 9, []],
    [
        'me',
        1,
        1,
        'Leg day done. Walking to the car took longer than the workout.',
        null,
        7,
        [
            ['marcusreed', '😂 every single time'],
            ['liammurphy', 'Stairs tomorrow will be fun'],
        ],
    ],
    [
        'me',
        4,
        3,
        'Trying this bowl for lunch prep this week. Chickpeas and sweet potato keep really well.',
        '1512621776951-a57141f2eefd',
        6,
        [['mayalifts', 'Adding this to my rotation']],
    ],
    [
        'me',
        9,
        6,
        'Bench finally moved up after three weeks stuck at the same weight.',
        null,
        8,
        [['calebfoster', 'Patience pays off']],
    ],
];

// exercise name, weight (lbs), reps
const plans: Record<string, [string, number, number][]> = {
    'Push Day': [
        ['Barbell Bench Press', 155, 8],
        ['Incline Bench Press (Dumbbell)', 55, 10],
        ['Seated Shoulder Press (Dumbbell)', 45, 10],
        ['Cable Crossover', 30, 12],
        ['Tricep Pushdown (Rope)', 50, 12],
    ],
    'Pull Day': [
        ['Deadlift (Barbell)', 245, 5],
        ['Bent-over Row (Barbell)', 135, 8],
        ['Wide Grip Pull Down', 120, 10],
        ['Hammer Curl', 30, 12],
        ['Reverse Peck Deck', 70, 15],
    ],
    'Leg Day': [
        ['Squat (Barbell)', 205, 6],
        ['Leg Press', 320, 10],
        ['Hack Squat', 180, 10],
        ['Leg Extension (Single)', 50, 12],
        ['Seated Hip Abduction Machine', 110, 15],
    ],
    'Upper Body Express': [
        ['Barbell Bench Press', 145, 8],
        ['T-Bar Row', 90, 10],
        ['Lateral Raises (Dumbbell)', 20, 15],
    ],
    'Arms & Shoulders': [
        ['Skullcrusher (EZ Bar)', 60, 10],
        ["21's Curl (EZ Bar)", 50, 21],
        ['Lateral Raises (Machine)', 60, 12],
        ['Concentration Curl (Dumbbell)', 25, 12],
    ],
};

// meal, food, calories, protein, carbs, fats
const menu: [string, string, number, number, number, number][][] = [
    [
        ['breakfast', 'Oatmeal with blueberries', 310, 11, 56, 6],
        ['breakfast', 'Greek yogurt', 150, 17, 9, 4],
        ['custom', 'Banana', 105, 1, 27, 0],
        ['lunch', 'Chicken and rice bowl', 620, 48, 68, 15],
        ['snack', 'Protein shake', 180, 30, 8, 3],
        ['dinner', 'Salmon with potatoes', 640, 42, 48, 30],
    ],
    [
        ['breakfast', 'Scrambled eggs (3)', 270, 19, 3, 20],
        ['breakfast', 'Whole wheat toast (2)', 180, 8, 32, 2],
        ['custom', 'Rice cakes with honey', 140, 2, 33, 0],
        ['lunch', 'Turkey avocado wrap', 540, 36, 46, 23],
        ['snack', 'Almonds (1 oz)', 164, 6, 6, 14],
        ['dinner', 'Beef stir fry with noodles', 710, 45, 72, 25],
    ],
    [
        ['breakfast', 'Protein pancakes', 420, 32, 50, 10],
        ['lunch', 'Tuna salad', 430, 38, 18, 23],
        ['snack', 'Apple with peanut butter', 285, 7, 34, 16],
        ['snack', 'Cottage cheese', 160, 24, 8, 4],
        ['dinner', 'Chicken burrito bowl', 760, 52, 80, 24],
    ],
];

// username, days ago, hours ago, unread count, lines (oldest first)
const chats: [string, number, number, number, string[][]][] = [
    [
        'marcusreed',
        0,
        1,
        2,
        [
            ['them', 'You training tonight?'],
            ['me', 'Yeah, around 6. Pull day'],
            ['them', 'Same. Try my version, the row volume is higher'],
            ['TEMPLATE'],
            ['me', 'Nice, saving it'],
            ['them', 'Tell me how the deadlifts feel'],
            ['them', 'And bring straps this time 😂'],
        ],
    ],
    [
        'mayalifts',
        0,
        5,
        0,
        [
            ['me', 'That salmon bowl looked great'],
            ['them', 'Thank you! 20 minutes, one pan'],
            ['me', 'What do you season it with?'],
            ['them', 'Soy, honey, garlic, chili flakes. Bake at 400 for 12 minutes'],
            ['me', 'Making it Wednesday'],
        ],
    ],
    [
        'priyaruns',
        1,
        2,
        1,
        [
            ['them', 'We have a group run on Saturday if you want in'],
            ['me', 'How far?'],
            [
                'them',
                'About 4 miles, easy pace, coffee after. No pressure if running is not your thing, half the group is there for the coffee anyway',
            ],
        ],
    ],
    [
        'diegoalv',
        3,
        4,
        0,
        [
            ['me', '12 lbs is huge, congrats'],
            ['them', 'Appreciate it! Logging food made the difference'],
            ['me', 'Same here honestly'],
        ],
    ],
    [
        'sofiarossi',
        6,
        2,
        0,
        [
            ['them', 'Do you have a good shoulder exercise that does not hurt?'],
            ['me', 'Try the machine lateral raises, go light'],
            ['them', 'Will do, thanks!'],
        ],
    ],
];

// username, type, days ago, hours ago, isRead
const notificationRows: [string, string, number, number, boolean][] = [
    ['marcusreed', 'like', 0, 1, false],
    ['liammurphy', 'comment', 0, 3, false],
    ['calebfoster', 'follow', 0, 8, false],
    ['mayalifts', 'like', 1, 2, true],
    ['amarafit', 'follow', 1, 6, true],
    ['sofiarossi', 'like', 2, 4, true],
    ['mayalifts', 'comment', 4, 2, true],
    ['ninap', 'follow', 5, 3, true],
    ['diegoalv', 'follow', 7, 1, true],
];

// ---------- Helpers ----------

const now = new Date();
const ago = (days: number, hours = 0, minutes = 0) =>
    new Date(now.getTime() - ((days * 24 + hours) * 60 + minutes) * 60000);
const stamp = (date: Date) => ({ createdAt: date, updatedAt: date, __v: 0 });

// The same username always gets the same id, so chats you have with sample people survive a re-run
const userIdFor = (username: string) =>
    new Types.ObjectId(createHash('md5').update(`seed:${username}`).digest('hex').slice(0, 24));

const MODELS: mongoose.Model<any>[] = [
    User,
    Post,
    Workout,
    WorkoutTemplate,
    WorkoutTemplateFolder,
    NutritionEntry,
    CustomCategory,
    Message,
    Notification,
];

// Validates against the model, then writes through the driver: Mongoose would drop the `seed` tag
const insert = async (model: mongoose.Model<any>, docs: any[]) => {
    for (const doc of docs) {
        const error = new model(doc).validateSync();
        if (error) throw error;
    }
    await model.collection.insertMany(docs.map((doc) => ({ ...doc, seed: TAG })));
    console.log(`${model.modelName}: ${docs.length}`);
};

const taggedIds = async (model: mongoose.Model<any>) =>
    (await model.collection.find({ seed: TAG }, { projection: { _id: 1 } }).toArray()).map(
        (doc) => doc._id,
    );

// Removes earlier sample data. `keptUserIds` are about to be created again with the same id.
const clearSampleData = async (keptUserIds: Types.ObjectId[]) => {
    const kept = new Set(keptUserIds.map(String));
    const userIds = await taggedIds(User);
    const goneIds = userIds.filter((id) => !kept.has(String(id)));
    const postIds = await taggedIds(Post);
    const workoutIds = await taggedIds(Workout);

    // References from real accounts and posts
    await User.collection.updateMany({}, {
        $pull: {
            followers: { $in: userIds },
            following: { $in: userIds },
            blockedUsers: { $in: goneIds },
            likedPosts: { $in: postIds },
            workouts: { $in: workoutIds },
        },
    } as any);
    await Post.collection.updateMany({}, {
        $pull: { likes: { $in: goneIds }, comments: { user: { $in: goneIds } } },
    } as any);

    // What you sent to, or got from, sample people who won't exist anymore
    await Message.collection.deleteMany({
        $or: [{ senderId: { $in: goneIds } }, { receiverId: { $in: goneIds } }],
    });
    await Notification.collection.deleteMany({
        $or: [{ from: { $in: goneIds } }, { to: { $in: goneIds } }],
    });

    for (const model of MODELS) await model.collection.deleteMany({ seed: TAG });
};

const buildBulkUsers = (password: string) =>
    Array.from({ length: BULK_USERS }, (_, i) => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const username = `${faker.internet.userName({ firstName, lastName }).toLowerCase()}_${i}`;
        return {
            ...newUser(password),
            _id: new Types.ObjectId(),
            name: `${firstName} ${lastName}`,
            username,
            email: `${username}@example.com`,
            gender: faker.helpers.arrayElement(['male', 'female']),
            dob: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }),
            height: faker.number.int({ min: 150, max: 200 }),
            weight: faker.number.int({ min: 110, max: 260 }),
            goal: faker.helpers.arrayElement(['lose-weight', 'build-muscle', 'maintain', '']),
            ...stamp(now),
        };
    });

// Fields every sample user starts with
const newUser = (password: string) => ({
    password,
    photo: '',
    weightUnit: 'lbs',
    restTimer: 120,
    followers: [] as Types.ObjectId[],
    following: [] as Types.ObjectId[],
    blockedUsers: [] as Types.ObjectId[],
    likedPosts: [] as Types.ObjectId[],
    workouts: [] as Types.ObjectId[],
    admin: false,
    nutritionGoals: { calories: null, protein: null, carbs: null, fats: null },
    expoPushToken: null,
    isActive: true,
    isBanned: false,
    suspendedUntil: null,
});

// ---------- Seed ----------

const seed = async (username: string, bulk: boolean) => {
    const me = await User.findOne({ username }).lean<any>();
    if (!me) throw new Error(`No "${username}" account. Register it in the app first.`);
    if (me.seed) throw new Error(`"${username}" is a sample user. Use an account you registered.`);

    const exerciseIds = new Map(
        (await Exercise.find().lean<any[]>()).map((e) => [e.name, String(e._id)]),
    );
    const missing = Object.values(plans)
        .flat()
        .map(([name]) => name)
        .filter((name) => !exerciseIds.has(name));
    if (missing.length) throw new Error(`Missing from the exercise library: ${missing.join(', ')}`);

    const ids = people.map((person) => userIdFor(person[1]));
    await clearSampleData(ids);

    const password = await bcrypt.hash(PASSWORD, 10);
    const idOf = (name: string) => (name === 'me' ? me._id : userIdFor(name));

    // People
    const users = people.map(([name, handle, gender, goal, height, weight], i) => ({
        ...newUser(password),
        _id: ids[i],
        name,
        username: handle,
        email: `${handle}@example.com`,
        gender,
        goal,
        height,
        weight,
        dob: new Date(Date.UTC(1986 + ((i * 5) % 17), (i * 7) % 12, 1 + ((i * 11) % 27))),
        // Every fifth person has no photo, so the initials fallback shows too
        photo:
            i % 5 === 4
                ? ''
                : `https://api.dicebear.com/9.x/avataaars/png?seed=${handle}&size=256&backgroundColor=b6e3f4,c0aede,d1d4f9`,
        ...stamp(ago(120 - i * 6)),
    }));

    // Follows: you follow the first 8 plus any you followed yourself (`me` was read before the
    // cleanup), ten follow you, and the rest are suggestions
    const alreadyFollowed = new Set((me.following ?? []).map(String));
    const iFollow = ids.filter((id, i) => i < 8 || alreadyFollowed.has(String(id)));
    const followMe = ids.slice(3, 13);
    users.forEach((user, i) => {
        for (const step of [1, 2, 4, 7]) {
            const target = users[(i + step) % users.length];
            user.following.push(target._id);
            target.followers.push(user._id);
        }
        if (iFollow.includes(user._id)) user.followers.push(me._id);
        if (followMe.includes(user._id)) user.following.push(me._id);
    });

    // Posts. Never use Cloudinary URLs here: deleting a post also deletes its Cloudinary image.
    const myLikes: Types.ObjectId[] = [];
    const posts = postRows.map(([who, days, hours, content, photo, likeCount, comments], i) => {
        const _id = new Types.ObjectId();
        const author = idOf(who);
        const date = ago(days, hours);
        const likers = users
            .map((_, k) => users[(k + i * 2) % users.length])
            .filter((user) => !user._id.equals(author))
            .slice(0, likeCount);
        likers.forEach((user) => user.likedPosts.push(_id));
        const likes = likers.map((user) => user._id);
        if (i % 3 === 0 && who !== 'me') {
            likes.push(me._id);
            myLikes.push(_id);
        }
        return {
            _id,
            author,
            content,
            ...(photo && {
                image: `https://images.unsplash.com/photo-${photo}?w=1000&h=1000&fit=crop&fm=jpg`,
            }),
            likes,
            comments: comments.map(([commenter, comment], k) => ({
                _id: new Types.ObjectId(),
                user: idOf(commenter),
                comment,
                createdAt: new Date(date.getTime() + (k + 1) * 17 * 60000),
            })),
            ...stamp(date),
        };
    });

    // Folders and templates
    const folder = (name: string, color: string, order: number, days: number) => ({
        _id: new Types.ObjectId(),
        userId: me._id,
        name,
        color,
        order,
        ...stamp(ago(days)),
    });
    const pplFolder = folder('Push / Pull / Legs', '#3b82f6', 0, 40);
    const quickFolder = folder('Quick sessions', '#22c55e', 1, 38);

    const template = (
        userId: Types.ObjectId,
        name: string,
        folderId: Types.ObjectId | null,
        description: string,
        days: number,
    ) => ({
        _id: new Types.ObjectId(),
        userId,
        name,
        description,
        ...(folderId && { folderId }),
        isPublic: false,
        exercises: plans[name].map(([exerciseName, targetWeight, targetReps]) => ({
            _id: new Types.ObjectId(),
            exerciseId: exerciseIds.get(exerciseName),
            exerciseName,
            restTime: 60,
            sets: [1, 2, 3].map((setNumber) => ({
                _id: new Types.ObjectId(),
                setNumber,
                targetReps,
                targetWeight,
            })),
        })),
        ...stamp(ago(days)),
    });
    const myTemplates = [
        template(me._id, 'Push Day', pplFolder._id, 'Chest, shoulders and triceps', 40),
        template(me._id, 'Pull Day', pplFolder._id, 'Back and biceps', 40),
        template(me._id, 'Leg Day', pplFolder._id, 'Squat first, machines after', 40),
        template(me._id, 'Upper Body Express', quickFolder._id, 'Under 40 minutes', 38),
        template(me._id, 'Arms & Shoulders', null, 'Extra day when there is time', 20),
    ];
    const sharedTemplate = template(idOf('marcusreed'), 'Pull Day', null, "Marcus's back day", 12);

    // Workouts: about four a week for six weeks, slowly getting heavier (weights in lbs)
    const workoutDays = [
        0, 1, 3, 5, 7, 8, 10, 12, 14, 16, 17, 19, 21, 23, 25, 26, 28, 30, 32, 33, 35, 37, 39, 40,
    ];
    const notes = [
        'Felt strong today.',
        '',
        'Slept badly, kept it light.',
        '',
        '',
        'Last set was a grind.',
    ];
    const workouts = workoutDays.map((days, i) => {
        const plan = myTemplates[i % 4];
        const freestyle = i % 6 === 5;
        const lighter = Math.floor(days / 14) * 5;
        const date = ago(days, 3, (i * 13) % 50);
        return {
            _id: new Types.ObjectId(),
            userId: me._id,
            workoutType: freestyle ? 'freestyle' : 'template',
            ...(!freestyle && { templateId: plan._id, templateName: plan.name }),
            duration: (plan.name === 'Upper Body Express' ? 34 : 56) * 60 + ((i * 137) % 700),
            exercises: plans[plan.name].map(([exerciseName, weight, reps], k) => ({
                _id: new Types.ObjectId(),
                exerciseId: exerciseIds.get(exerciseName),
                exerciseName,
                sets: [1, 2, 3].map((setNumber) => ({
                    _id: new Types.ObjectId(),
                    setNumber,
                    weight: Math.max(5, weight - lighter),
                    reps: setNumber === 3 ? reps - (k % 3) : reps,
                    // One unfinished set now and then
                    completed: !(i % 7 === 3 && k === 4 && setNumber === 3),
                })),
            })),
            completedAt: date,
            ...(notes[i % 6] && { notes: notes[i % 6] }),
            ...stamp(date),
        };
    });

    // Nutrition: today and the 13 days before. Noon UTC lands on the right day whether the API
    // runs in Docker (UTC) or on the Mac.
    const category = {
        _id: new Types.ObjectId(),
        user: me._id,
        name: 'Pre-workout',
        color: '#f97316',
        order: 0,
        ...stamp(ago(30)),
    };
    const nutrition = Array.from({ length: 14 }, (_, day) =>
        menu[day % menu.length].map(
            ([mealCategory, foodItem, calories, protein, carbs, fats], i) => ({
                _id: new Types.ObjectId(),
                user: me._id,
                date: new Date(
                    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - day, 12),
                ),
                mealCategory,
                ...(mealCategory === 'custom' && { customCategoryId: category._id }),
                foodItem,
                calories,
                protein,
                carbs,
                fats,
                ...stamp(ago(day, 6 - i)),
            }),
        ),
    ).flat();

    // Messages
    const messages = chats.flatMap(([who, days, hours, unread, lines]) =>
        lines.map(([side, text], i) => {
            const mine = side === 'me';
            const isTemplate = side === 'TEMPLATE';
            const minutesBeforeLast = (lines.length - 1 - i) * 6;
            return {
                _id: new Types.ObjectId(),
                senderId: mine ? me._id : idOf(who),
                receiverId: mine ? idOf(who) : me._id,
                text: isTemplate ? `Shared workout template: ${sharedTemplate.name}` : text,
                messageType: isTemplate ? 'template' : 'text',
                ...(isTemplate && { templateData: sharedTemplate._id }),
                read: i < lines.length - unread,
                ...stamp(ago(days, hours, minutesBeforeLast)),
            };
        }),
    );

    // Notifications
    const notifications = notificationRows.map(([who, type, days, hours, isRead]) => ({
        _id: new Types.ObjectId(),
        from: idOf(who),
        to: me._id,
        type,
        isRead,
        ...stamp(ago(days, hours)),
    }));

    await insert(User, bulk ? [...users, ...buildBulkUsers(password)] : users);
    await insert(Post, posts);
    await insert(WorkoutTemplateFolder, [pplFolder, quickFolder]);
    await insert(WorkoutTemplate, [...myTemplates, sharedTemplate]);
    await insert(Workout, workouts);
    await insert(CustomCategory, [category]);
    await insert(NutritionEntry, nutrition);
    await insert(Message, messages);
    await insert(Notification, notifications);

    // Your account: link the new records, and fill profile fields only where they're empty
    const profile: Record<string, unknown> = {};
    if (me.height == null) profile.height = 178;
    if (me.weight == null) profile.weight = me.weightUnit === 'kg' ? 82 : 180;
    if (!me.goal) profile.goal = 'build-muscle';
    if (me.nutritionGoals?.calories == null) {
        profile.nutritionGoals = { calories: 2400, protein: 170, carbs: 260, fats: 75 };
    }
    await User.collection.updateOne({ _id: me._id }, {
        $addToSet: {
            following: { $each: iFollow },
            followers: { $each: followMe },
            likedPosts: { $each: myLikes },
            workouts: { $each: workouts.map((workout) => workout._id) },
        },
        ...(Object.keys(profile).length > 0 && { $set: profile }),
    } as any);

    console.log(`\nDone. Sample data is linked to "${username}".`);
    console.log(`Sample users log in with ${PASSWORD}, e.g. mayalifts@example.com`);
};

const main = async () => {
    const args = process.argv.slice(2);
    const flags = args.filter((arg) => arg.startsWith('--'));
    const unknown = flags.find((flag) => !['--bulk', '--clear'].includes(flag));
    if (unknown) throw new Error(`Unknown option ${unknown}. Use --bulk or --clear.`);
    const username = args.find((arg) => !arg.startsWith('--')) ?? DEFAULT_USERNAME;

    await mongoose.connect(LOCAL_DB, { serverSelectionTimeoutMS: 5000 });
    if (flags.includes('--clear')) {
        await clearSampleData([]);
        console.log('Sample data removed.');
    } else {
        await seed(username, flags.includes('--bulk'));
    }
};

main()
    .catch((error) => {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());

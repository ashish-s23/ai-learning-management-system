export const additional = {
  course0: [
    {
      title: "Time complexity",
      text: "Count how the work grows as input size n increases. Ignore fixed multipliers and lower-order terms when finding the dominant growth rate.",
      example:
        "A loop visits n items and scans n partners for each. At n = 4 it checks 16 pairs. At n = 8 it checks 64.",
      note: "Doubling n roughly quadruples quadratic work.",
      question: "What is the growth rate of n² + 3n?",
      options: ["O(n)", "O(n²)", "O(log n)"],
      answer: 1,
      practice: [
        {
          question:
            "How many pairs do two full nested loops of size 6 examine?",
          options: ["36", "12", "6"],
          answer: 0,
          explanation: "Each of six outer steps runs six inner steps.",
        },
        {
          question: "What is the growth rate of 4n + 20?",
          options: ["Constant", "Quadratic", "Linear"],
          answer: 2,
          explanation:
            "The n term dominates and the factor four stays constant.",
        },
      ],
    },
    {
      title: "Prefix sums",
      text: "Store the sum of the first i elements in P[i], starting with P[0] = 0. Subtract two prefix values to remove everything before a requested range.",
      example:
        "For [3, 1, 4, 2], P = [0, 3, 4, 8, 10]. The sum from index 1 through 2 is P[3] − P[1] = 5.",
      note: "For inclusive indices l to r, use P[r + 1] − P[l].",
      question: "What is the sum at indices 2 through 3?",
      options: ["7", "10", "6"],
      answer: 2,
      practice: [
        {
          question: "What is P[2] for [2, 6, 1] with P[0] = 0?",
          options: ["8", "6", "9"],
          answer: 0,
          explanation: "The first two elements sum to eight.",
        },
        {
          question:
            "After building prefix sums, what is the cost of one range sum?",
          options: ["O(n)", "O(n²)", "O(1)"],
          answer: 2,
          explanation: "Two array reads and one subtraction suffice.",
        },
      ],
    },
    {
      title: "Two pointers",
      text: "To find a target pair in a sorted array, start at opposite ends. A small sum rules out the left value. A large sum rules out the right value.",
      example:
        "For [1, 3, 6, 8] and target 9, the first pair works. For target 11, advance the left pointer to 3 and keep 8.",
      note: "Stop when the pointers meet to avoid using one element twice.",
      question: "What should move when the sum is too large?",
      options: [
        "Left pointer rightward",
        "Right pointer leftward",
        "Both pointers outward",
      ],
      answer: 1,
      practice: [
        {
          question: "For [1, 4, 7, 9] and target 13, which pair works?",
          options: ["4 and 9", "1 and 9", "4 and 7"],
          answer: 0,
          explanation: "Their sum is 13.",
        },
        {
          question: "Why advance the left pointer when the sum is too small?",
          options: [
            "The right value is always wrong",
            "Its current value fails even with the largest candidate",
            "The array is unsorted",
          ],
          answer: 1,
          explanation: "Smaller right values would only reduce the sum.",
        },
      ],
    },
    {
      title: "Sliding windows",
      text: "A fixed-size window tracks a contiguous group. After computing its first sum, subtract the outgoing value and add the incoming value at every step.",
      example:
        "For [2, 5, 1, 8] with width two, sums are 7, 6 and 9. The last step computes 6 − 5 + 8.",
      note: "An array of n elements has n − k + 1 windows of valid width k.",
      question: "How many width-three windows fit in seven items?",
      options: ["3", "4", "5"],
      answer: 2,
      practice: [
        {
          question: "A window sums to 12. Remove 5 and add 8. New sum?",
          options: ["25", "9", "15"],
          answer: 2,
          explanation: "Compute 12 − 5 + 8.",
        },
        {
          question: "What is the largest width-two sum in [5, 1, 4, 3]?",
          options: ["7", "6", "9"],
          answer: 0,
          explanation: "Consecutive sums are 6, 5 and 7.",
        },
      ],
    },
    {
      title: "Hash maps",
      text: "A hash map associates each key with a value. For a target sum, look up the required complement before recording the current number.",
      example:
        "For target 10 and [6, 2, 4], store 6 then 2. When 4 arrives, its complement 6 is already present.",
      note: "Looking up before inserting prevents pairing an element with itself.",
      question: "Which complement does 7 need for target 12?",
      options: ["7", "19", "5"],
      answer: 2,
      practice: [
        {
          question:
            "How many distinct keys are in a frequency map of [2, 2, 3, 3, 3]?",
          options: ["2", "3", "5"],
          answer: 0,
          explanation: "Only 2 and 3 appear as keys.",
        },
        {
          question: "Can [5] satisfy target 10 with two distinct indices?",
          options: ["Yes, reuse index 0", "No", "Only after sorting"],
          answer: 1,
          explanation: "There is only one index.",
        },
      ],
    },
    {
      title: "Linked lists",
      text: "Each node stores a value and a link to the next node. Inserting after a known node needs two link changes. Finding a node by position requires following links.",
      example:
        "To turn A → C into A → B → C, set B.next to A.next first. Then set A.next to B.",
      note: "Save the old successor before replacing its link.",
      question:
        "How much time does insertion after a known node take with an allocated node?",
      options: ["O(1)", "O(n²)", "O(n)"],
      answer: 0,
      practice: [
        {
          question:
            "What should B.next reference when inserting B between A and C?",
          options: ["A", "B", "C"],
          answer: 2,
          explanation:
            "The new node must keep the original successor reachable.",
        },
        {
          question:
            "What is worst-case lookup time by position in a singly linked list?",
          options: ["O(log n)", "O(n)", "O(1)"],
          answer: 1,
          explanation:
            "Reaching the last node may require traversing the list.",
        },
      ],
    },
    {
      title: "Recursion and base cases",
      text: "A recursive function solves a smaller instance of its problem. A base case returns directly, and every recursive call must move toward that case.",
      example:
        "For nonnegative n, factorial(0) = 1. Expanding factorial(4) gives 4 × 3 × 2 × 1 × 1 = 24.",
      note: "Trace both the calls down and the returned values up.",
      question: "Which call reduces factorial(n) toward zero for positive n?",
      options: ["factorial(n − 1)", "factorial(n)", "factorial(n + 1)"],
      answer: 0,
      practice: [
        {
          question: "What is factorial(3)?",
          options: ["9", "6", "3"],
          answer: 1,
          explanation: "Multiply 3 × 2 × 1.",
        },
        {
          question: "What stops recursive calls?",
          options: [
            "A second recursive call",
            "A larger input",
            "A reachable base case",
          ],
          answer: 2,
          explanation: "The base case returns without another recursive call.",
        },
      ],
    },
    {
      title: "Binary search trees",
      text: "In a binary search tree with distinct keys, smaller keys go to the left and larger keys to the right. Search follows one branch after each comparison.",
      example:
        "Insert 8, 3, 10 and 6. Starting at 8, move left to 3 and right to 6. Inorder traversal gives 3, 6, 8, 10.",
      note: "Search costs O(h) for height h. A chain can have linear height.",
      question: "Where does 6 go in the example?",
      options: ["Right child of 3", "Left child of 3", "Right child of 10"],
      answer: 0,
      practice: [
        {
          question: "Which traversal lists BST keys in ascending order?",
          options: ["Preorder", "Level order", "Inorder"],
          answer: 2,
          explanation:
            "Visiting left, root and right respects the search ordering.",
        },
        {
          question:
            "Insert 2, 4, 6 into an empty ordinary BST. What shape results?",
          options: ["Left chain", "Right chain", "Root with two children"],
          answer: 1,
          explanation: "Each new key exceeds all earlier keys.",
        },
      ],
    },
    {
      title: "Dynamic programming",
      text: "When smaller problems repeat, store their results. Define a state, write its recurrence and compute states only after their dependencies are ready.",
      example:
        "With steps of size 1 or 2, ways[0] = ways[1] = 1. Each later value adds the previous two. For steps 2, 3 and 4 the counts are 2, 3 and 5.",
      note: "The last move partitions paths into those coming from i − 1 and i − 2.",
      question: "How many ways reach step 5?",
      options: ["8", "5", "10"],
      answer: 0,
      practice: [
        {
          question: "What does memoization store?",
          options: [
            "Previously computed results",
            "Only loop counters",
            "Only input size",
          ],
          answer: 0,
          explanation: "It avoids repeating identical subproblems.",
        },
        {
          question: "How many ways reach step 3 with jumps of 1 or 2?",
          options: ["2", "4", "3"],
          answer: 2,
          explanation: "The sequences are 111, 12 and 21.",
        },
      ],
    },
  ],
  course1: [
    {
      title: "Regression and classification",
      text: "Regression predicts a numeric quantity. Classification predicts a category. A numeric code can still represent a category if arithmetic on it has no meaning.",
      example:
        "Predicting delivery time in minutes is regression. Predicting whether a delivery is late is classification.",
      note: "Choose the task from the meaning of the target.",
      question: "Which task predicts a category?",
      options: [
        "Predict the fruit type",
        "Predict fruit weight",
        "Predict tree height",
      ],
      answer: 0,
      practice: [
        {
          question: "Which task is regression?",
          options: [
            "Classify email as spam",
            "Identify a flower species",
            "Estimate daily rainfall in mm",
          ],
          answer: 2,
          explanation: "Rainfall amount is a numeric measurement.",
        },
        {
          question:
            "Is predicting a bus route ID from fixed route labels classification or regression?",
          options: ["Regression", "Clustering", "Classification"],
          answer: 2,
          explanation:
            "The numbers name categories with no meaningful arithmetic.",
        },
      ],
    },
    {
      title: "Missing data",
      text: "First check which values are missing and why. One option for numeric data is to replace missing entries with the median learned from the training set.",
      example:
        "Training values 2, 4, 6 and 100 have median 5. Use 5 to fill a missing validation value without fitting on validation data.",
      note: "A missing measurement and a recorded zero can mean different things.",
      question: "What is the median of 3, 7 and 80?",
      options: ["3", "30", "7"],
      answer: 2,
      practice: [
        {
          question: "Which data should determine an imputation median?",
          options: ["Training split", "Validation split", "Test split"],
          answer: 0,
          explanation:
            "Using held-out values during fitting leaks information.",
        },
        {
          question:
            "How should an absent attendance record initially be treated?",
          options: [
            "Always as full attendance",
            "As missing",
            "Always as zero",
          ],
          answer: 1,
          explanation: "An absent record alone does not establish attendance.",
        },
      ],
    },
    {
      title: "Feature scaling",
      text: "Standardization subtracts the training mean and divides by the training standard deviation. It helps prevent a feature with large units from dominating distances.",
      example:
        "With mean 50 and standard deviation 10, a score of 70 becomes (70 − 50) / 10 = 2.",
      note: "A standardized score of zero corresponds to the training mean.",
      question: "What does a score of 40 become here?",
      options: ["1", "4", "−1"],
      answer: 2,
      practice: [
        {
          question: "Mean 20, standard deviation 5. Standardize 30.",
          options: ["10", "6", "2"],
          answer: 2,
          explanation: "Subtract 20 and divide by 5.",
        },
        {
          question: "Why scale features for distance-based models?",
          options: [
            "Create target labels",
            "Remove every outlier",
            "Reduce domination by large units",
          ],
          answer: 2,
          explanation: "Changing units changes numerical distances.",
        },
      ],
    },
    {
      title: "Linear regression",
      text: "A line predicts y using a slope and an intercept. The slope measures the predicted change in y for one additional unit of x.",
      example:
        "For y = 3x + 2 and x = 4, the prediction is 14. If the observation is 16, the residual is 16 − 14 = 2.",
      note: "Residual = observed value − prediction.",
      question: "What does the line predict at x = 0?",
      options: ["2", "0", "3"],
      answer: 0,
      practice: [
        {
          question: "For y = 4x + 1, how much does y change when x rises by 2?",
          options: ["4", "9", "8"],
          answer: 2,
          explanation: "Multiply the slope by the change in x.",
        },
        {
          question: "Observed value 8, prediction 10. What is the residual?",
          options: ["2", "−2", "18"],
          answer: 1,
          explanation: "Subtract the prediction from the observation.",
        },
      ],
    },
    {
      title: "Logistic regression",
      text: "For binary classification, logistic regression maps a linear score to a probability using a sigmoid. A threshold converts the probability into a predicted class.",
      example:
        "With a threshold of 0.6, probabilities of 0.7 and 0.4 yield positive and negative predictions respectively.",
      note: "Raising the threshold can reduce the number of positive predictions.",
      question: "At a threshold of 0.8, how is 0.7 classified?",
      options: ["Positive", "Negative", "Exactly on the threshold"],
      answer: 1,
      practice: [
        {
          question: "Which range contains sigmoid probabilities?",
          options: ["0 to 1", "−10 to −2", "2 to 5"],
          answer: 0,
          explanation: "The sigmoid maps real scores into the unit interval.",
        },
        {
          question:
            "At threshold 0.5, how many positives come from 0.1, 0.6, 0.9?",
          options: ["3", "2", "1"],
          answer: 1,
          explanation: "Two values exceed the threshold.",
        },
      ],
    },
    {
      title: "Decision trees",
      text: "A decision tree asks a sequence of feature questions. Each split creates branches. A leaf supplies the prediction for all examples reaching it.",
      example:
        "A tree predicts a long trip if distance exceeds 10 km. Otherwise it checks traffic. A 12 km trip stops at the first decision.",
      note: "Limiting depth reduces the number of splits on each path.",
      question: "Where is the final prediction stored?",
      options: ["Leaf", "Training index", "Feature name"],
      answer: 0,
      practice: [
        {
          question: "Which change can reduce tree overfitting?",
          options: [
            "Lower maximum depth",
            "Memorize each training row",
            "Remove depth limits",
          ],
          answer: 0,
          explanation: "Shallower trees can represent fewer detailed splits.",
        },
        {
          question: "A tree tests age > 20. Which branch does age 20 follow?",
          options: ["False", "Both", "True"],
          answer: 0,
          explanation: "The comparison is strictly greater than.",
        },
      ],
    },
    {
      title: "K-nearest neighbors",
      text: "KNN finds the k closest training examples to a new point. Classification takes a vote among their labels. Both distance choice and feature scaling matter.",
      example:
        "For k = 3 the closest labels are blue, red and blue. Two votes make blue the prediction.",
      note: "Small k can react strongly to a single noisy neighbor.",
      question: "Which class wins a vote of A, B, B, B, A?",
      options: ["B", "Tie", "A"],
      answer: 0,
      practice: [
        {
          question: "For k = 1, whose label is used?",
          options: [
            "Largest class overall",
            "Farthest example",
            "Closest example",
          ],
          answer: 2,
          explanation: "Only one nearest neighbor votes.",
        },
        {
          question: "Which model is especially sensitive to feature units?",
          options: [
            "A constant predictor",
            "KNN using Euclidean distance",
            "A majority-only baseline",
          ],
          answer: 1,
          explanation: "Large numerical scales dominate distance calculations.",
        },
      ],
    },
    {
      title: "K-means clustering",
      text: "K-means groups unlabeled points around k centers. Assign each point to its nearest center, then recompute each center as the mean of its assigned points.",
      example:
        "For points 1, 3, 8, 10 with initial centers 1 and 10, the groups are [1, 3] and [8, 10]. Updated centers are 2 and 9.",
      note: "Different initial centers can lead to different final groups.",
      question: "What is the new center for 2, 4 and 9?",
      options: ["9", "5", "4"],
      answer: 1,
      practice: [
        {
          question: "What do you choose before standard K-means begins?",
          options: [
            "Accuracy threshold",
            "True label for every point",
            "Number of clusters",
          ],
          answer: 2,
          explanation: "The value of k specifies how many centers to maintain.",
        },
        {
          question: "Centers are 2 and 10. Which center is closer to 4?",
          options: ["Both equally", "10", "2"],
          answer: 2,
          explanation: "The distances are 2 and 6.",
        },
      ],
    },
    {
      title: "Confusion matrices",
      text: "A confusion matrix separates correct predictions from two kinds of mistakes. A false positive flags a negative example. A false negative misses a positive example.",
      example:
        "With 12 true positives, 6 true negatives and 2 mistakes, accuracy is (12 + 6) / 20 = 90%.",
      note: "Accuracy counts all correct predictions. Check class balance before interpreting it.",
      question:
        "A spam message passes through the filter. If spam is positive, what happened?",
      options: ["True negative", "False negative", "False positive"],
      answer: 1,
      practice: [
        {
          question:
            "A normal message is flagged as spam. Spam is positive. What is this?",
          options: ["True positive", "False negative", "False positive"],
          answer: 2,
          explanation: "A negative example received a positive prediction.",
        },
        {
          question: "What is accuracy with 18 correct results out of 24?",
          options: ["80%", "60%", "75%"],
          answer: 2,
          explanation: "18 divided by 24 equals 0.75.",
        },
      ],
    },
  ],
  course2: [
    {
      title: "JSON request bodies",
      text: "A JSON object carries named values. JSON strings and property names use double quotes. The Content-Type header tells a server how to interpret the body.",
      example:
        'Sending {"name":"Asha","year":2} with application/json allows Express to read req.body.year as the number 2.',
      note: 'The JSON values 2 and "2" have different types.',
      question: "Which value is a JSON boolean?",
      options: ["1", '"true"', "true"],
      answer: 2,
      practice: [
        {
          question: "Which is a JSON string?",
          options: ["null", "42", '"42"'],
          answer: 2,
          explanation: "Quoted text is a string even if it contains digits.",
        },
        {
          question:
            "Which value represents an explicit empty reference in JSON?",
          options: ["null", "undefined", "NaN"],
          answer: 0,
          explanation: "JSON includes null but excludes undefined and NaN.",
        },
      ],
    },
    {
      title: "Path and query parameters",
      text: "A path parameter identifies a resource in a route. A query parameter modifies the request, often by filtering, sorting or changing page size.",
      example:
        'For GET /courses/42?lang=en and route /courses/:id, req.params.id is "42" and req.query.lang is "en".',
      note: "Express route parameters arrive as strings. Validate before numeric conversion.",
      question: "Where is lang read in this example?",
      options: ["req.body.lang", "req.params.lang", "req.query.lang"],
      answer: 2,
      practice: [
        {
          question:
            "For /books/12 and route /books/:id, what is req.params.id?",
          options: ['"12"', '"id"', '"books"'],
          answer: 0,
          explanation: "The named segment captures the text 12.",
        },
        {
          question: "Which URL filters courses by level using a query string?",
          options: [
            "/courses?level=easy",
            "/courses/level/easy",
            "/courses#easy",
          ],
          answer: 0,
          explanation: "The question mark starts the query.",
        },
      ],
    },
    {
      title: "Input validation",
      text: "Validate types, ranges and required fields before storing a record. Reject invalid data with a helpful message identifying the field to correct.",
      example:
        "A quiz score must be an integer between 0 and 100. The value 91 passes. Values 104 and 6.5 fail for different reasons.",
      note: "Check both Number.isInteger(score) and the permitted range.",
      question: "Which score passes this rule?",
      options: ["99.5", "−2", "0"],
      answer: 2,
      practice: [
        {
          question: "Which check rejects a fractional score of 7.5?",
          options: ["score >= 0", "Number.isInteger(score)", "score <= 100"],
          answer: 1,
          explanation: "The value lies within the range but is fractional.",
        },
        {
          question: "When should a server validate incoming records?",
          options: [
            "Before writing to storage",
            "Only on the client",
            "Only after insertion",
          ],
          answer: 0,
          explanation:
            "Server validation keeps invalid records out of storage.",
        },
      ],
    },
    {
      title: "CRUD operations",
      text: "Create, read, update and delete are the basic operations on stored resources. Map each operation to a route and define the expected response.",
      example:
        "POST /courses creates a course. GET /courses/8 fetches it. PATCH /courses/8 changes its title. DELETE /courses/8 removes it.",
      note: "An update should identify the record and specify the fields being changed.",
      question: "Which operation removes a course?",
      options: ["GET", "DELETE", "POST"],
      answer: 1,
      practice: [
        {
          question: "Which CRUD action matches GET /books/9?",
          options: ["Delete", "Read", "Create"],
          answer: 1,
          explanation: "GET retrieves the identified resource.",
        },
        {
          question: "Which operation changes an existing title?",
          options: ["Create a second record", "Update", "Read"],
          answer: 1,
          explanation: "The record stays the same while a field changes.",
        },
      ],
    },
    {
      title: "Asynchronous handlers",
      text: "Database calls often return promises. An async handler can await the result before deciding what to return. While waiting, the runtime can service other requests.",
      example:
        "After const item = await findCourse(id), return a 404 response when item is missing. Otherwise send the course as JSON.",
      note: "Return after sending an early response to avoid sending another one.",
      question: "What does await obtain from a fulfilled promise?",
      options: ["An HTTP route", "Its resolved value", "The database name"],
      answer: 1,
      practice: [
        {
          question: "What does an async JavaScript function return?",
          options: ["A promise", "Always a number", "Always a string"],
          answer: 0,
          explanation: "The runtime wraps returned values in a promise.",
        },
        {
          question:
            "A lookup returns no matching record. What should the handler do?",
          options: [
            "Send 404 and return",
            "Send success and then 404",
            "Wait forever",
          ],
          answer: 0,
          explanation: "Returning prevents a second response.",
        },
      ],
    },
    {
      title: "Pagination",
      text: "Pagination divides a long collection into smaller pages. For one-based page numbers, skip (page − 1) × limit records and return at most limit rows.",
      example:
        "With 10 rows per page, page 3 skips 20 rows and returns rows 21 through 30 when available.",
      note: "Use a stable sort order so page boundaries are predictable.",
      question: "How many rows does page 4 skip with limit 5?",
      options: ["5", "15", "20"],
      answer: 1,
      practice: [
        {
          question:
            "With page size 8, which row starts page 3 using one-based rows?",
          options: ["17", "24", "16"],
          answer: 0,
          explanation: "Two complete pages account for the first 16 rows.",
        },
        {
          question: "Why include a unique sort key in pagination?",
          options: [
            "Break ties consistently",
            "Increase page size",
            "Remove validation",
          ],
          answer: 0,
          explanation: "Tied rows need a stable order across pages.",
        },
      ],
    },
    {
      title: "Idempotent requests",
      text: "An operation is idempotent when repeating the same request has the same intended effect as making it once. Responses may still differ.",
      example:
        "Setting a title to Basics twice leaves the title unchanged after the first call. Incrementing a counter twice changes it twice.",
      note: "An idempotent operation can have different response codes on a retry.",
      question: "Which operation is idempotent?",
      options: ["Set progress to 40%", "Add 10 points", "Append a new row"],
      answer: 0,
      practice: [
        {
          question:
            "Deleting the same record twice leaves it absent. Is that idempotent?",
          options: ["Yes", "No", "Only if both responses match"],
          answer: 0,
          explanation: "The intended final state is unchanged.",
        },
        {
          question:
            "A counter starts at 3. Two increment requests leave what value?",
          options: ["4", "5", "3"],
          answer: 1,
          explanation: "Each call adds one independently.",
        },
      ],
    },
    {
      title: "Error handling",
      text: "Centralized error middleware turns failures into consistent responses. Express recognizes an error handler by its four parameters and checks it after the route passes an error.",
      example:
        "A database lookup fails. The route calls next(err), and the error middleware returns a generic error response while recording the diagnostic internally.",
      note: "Register error middleware after the routes it handles.",
      question: "Which signature is for Express error middleware?",
      options: ["(res, next)", "(err, req, res, next)", "(req, res)"],
      answer: 1,
      practice: [
        {
          question: "What does next(err) normally select in Express?",
          options: [
            "The first route again",
            "A CSS file",
            "Error handling middleware",
          ],
          answer: 2,
          explanation: "The argument signals an error to the routing chain.",
        },
        {
          question: "Which response fits an unexpected internal failure?",
          options: ["500", "204", "201"],
          answer: 0,
          explanation: "500 represents an unexpected server-side problem.",
        },
      ],
    },
    {
      title: "API integration testing",
      text: "An integration test exercises a complete request through routing, validation and storage. Check both the HTTP response and the resulting application state.",
      example:
        "Create a lesson, save its returned ID and fetch it by that ID. Compare the returned title with the title originally submitted.",
      note: "Use isolated test data so repeated runs start from a known state.",
      question: "Which check confirms the new record can be read?",
      options: [
        "Check the CSS color",
        "Fetch it by its ID",
        "Count route definitions",
      ],
      answer: 1,
      practice: [
        {
          question: "Why use an isolated test database?",
          options: [
            "Increase response size",
            "Change the UI theme",
            "Keep test runs independent",
          ],
          answer: 2,
          explanation: "Earlier data could otherwise change later results.",
        },
        {
          question: "Which test checks a validation failure?",
          options: [
            "Change the server port",
            "Send an invalid body and expect rejection",
            "Open the dashboard",
          ],
          answer: 1,
          explanation: "A negative test verifies the invalid input path.",
        },
      ],
    },
  ],
  course3: [
    {
      title: "Variables and data types",
      text: "A variable stores a value of a declared type. Choose int for whole numbers, double for fractional values, char for a single character and bool for true or false.",
      example:
        "With int a = 7 and int b = 2, a / b gives 3. Dividing 7.0 by 2 gives 3.5 because one operand is floating point.",
      note: "Converting the result after integer division cannot recover the discarded fraction.",
      question: "Which expression evaluates to 2.5?",
      options: ["5.0 / 2", "5 / 2", "int(2.5)"],
      answer: 0,
      practice: [
        {
          question: "What is 9 / 4 with two positive C++ integers?",
          options: ["2", "2.25", "3"],
          answer: 0,
          explanation: "Integer division discards the fractional part.",
        },
        {
          question: "Which type stores true and false directly?",
          options: ["double", "std::string", "bool"],
          answer: 2,
          explanation: "Boolean values represent logical states.",
        },
      ],
    },
    {
      title: "Conditions and loops",
      text: "Use if to choose a branch and a loop to repeat work. A for loop has an initializer, a test before each iteration and an update after the body.",
      example:
        "Set sum = 0. With for (int i = 1; i <= 4; ++i) sum += i; the running values are 1, 3, 6 and 10.",
      note: "Trace the first and last iterations to find off-by-one errors.",
      question: "How many iterations run from i = 0 while i < 5 with ++i?",
      options: ["5", "4", "6"],
      answer: 0,
      practice: [
        {
          question:
            "Which branch runs if an if condition is false and an else is present?",
          options: ["if", "Both", "else"],
          answer: 2,
          explanation: "The else branch covers the false case.",
        },
        {
          question: "What is the sum of integers 1 through 5?",
          options: ["15", "14", "10"],
          answer: 0,
          explanation: "1 + 2 + 3 + 4 + 5 equals 15.",
        },
      ],
    },
    {
      title: "Strings and characters",
      text: "A std::string stores a sequence of characters. Use size() to get its length and substr(start, count) to copy part of it.",
      example:
        'For std::string s = "planet", s.substr(1, 3) starts at l and takes three characters, giving "lan".',
      note: "Use getline to read a line that includes spaces.",
      question: "What does s.substr(0, 2) return for planet?",
      options: ["la", "pl", "pla"],
      answer: 1,
      practice: [
        {
          question: 'What is the length of the ASCII string "cloud"?',
          options: ["5", "4", "6"],
          answer: 0,
          explanation: "Its five characters occupy five string elements.",
        },
        {
          question: 'What does std::string("coding").substr(2, 3) produce?',
          options: ["odi", "din", "ding"],
          answer: 1,
          explanation: "Start at d and copy three characters.",
        },
      ],
    },
    {
      title: "Vectors",
      text: "A std::vector is a resizable sequence. push_back adds an element at the end. pop_back removes the last element when the vector is nonempty.",
      example:
        "Starting with {3, 5}, push_back(7) produces {3, 5, 7}. After pop_back(), size() returns 2.",
      note: "Size counts existing elements. Capacity describes allocated room for elements.",
      question: "Which operation adds an item at the end?",
      options: ["pop_back", "push_back", "clear"],
      answer: 1,
      practice: [
        {
          question:
            "A vector starts empty. Push twice and pop once. What is its size?",
          options: ["0", "2", "1"],
          answer: 2,
          explanation: "Each push adds one and the pop removes one.",
        },
        {
          question:
            "Which method reports room before reallocation becomes necessary?",
          options: ["empty()", "capacity()", "size()"],
          answer: 1,
          explanation:
            "Capacity counts how many elements fit in allocated storage.",
        },
      ],
    },
    {
      title: "Pointers and addresses",
      text: "A pointer stores an address. The address-of operator & obtains the address of a variable. Dereferencing a valid pointer with * accesses its current object.",
      example:
        "int n = 4; int* p = &n; *p = 9; changes n to 9 because p points to n.",
      note: "A pointer must refer to a live object before you dereference it.",
      question: "Which expression obtains the address of n?",
      options: ["*n", "n + 1", "&n"],
      answer: 2,
      practice: [
        {
          question: "If p points to n, which expression reads n through p?",
          options: ["*p", "&p", "p + 1"],
          answer: 0,
          explanation: "Dereferencing accesses the pointed-to object.",
        },
        {
          question: "What does nullptr represent?",
          options: [
            "An integer variable",
            "The first array element",
            "No object address",
          ],
          answer: 2,
          explanation: "It represents a null pointer value.",
        },
      ],
    },
    {
      title: "Constructors and initialization",
      text: "A constructor uses the class name and has no return type. A member initializer list initializes fields before the constructor body runs.",
      example:
        "Point(int a, int b) : x(a), y(b) {} initializes x to 3 and y to 5 when constructing Point p(3, 5).",
      note: "Members initialize in declaration order, even if the initializer list uses another order.",
      question: "What is y after Point p(8, 6)?",
      options: ["6", "8", "0"],
      answer: 0,
      practice: [
        {
          question: "Which name must a constructor for Book use?",
          options: ["create", "init", "Book"],
          answer: 2,
          explanation: "A C++ constructor uses its class name.",
        },
        {
          question:
            "When are members initialized relative to the constructor body?",
          options: ["At destruction", "After it returns", "Before it runs"],
          answer: 2,
          explanation: "Initialization precedes execution of the body.",
        },
      ],
    },
    {
      title: "Inheritance and overriding",
      text: "Public inheritance models an is-a relationship. A derived class can override a virtual method to provide specialized behavior when called through a base reference.",
      example:
        "Dog overrides Animal::sound(). An Animal reference bound to a Dog invokes the Dog version when sound is virtual.",
      note: "Use override so the compiler checks that a matching virtual method exists.",
      question: "Which keyword enables dynamic dispatch on a base method?",
      options: ["static", "virtual", "namespace"],
      answer: 1,
      practice: [
        {
          question: "What does override help catch?",
          options: [
            "An empty vector",
            "An uninitialized loop index",
            "A mismatched virtual method signature",
          ],
          answer: 2,
          explanation:
            "The compiler verifies a matching base virtual function.",
        },
        {
          question: "Which relationship models public inheritance?",
          options: [
            "A car has a wheel",
            "A dog is an animal",
            "A folder contains a file",
          ],
          answer: 1,
          explanation: "A derived object can be used through its base type.",
        },
      ],
    },
    {
      title: "STL sorting and iterators",
      text: "Iterators mark positions in a container. std::sort takes a half-open range that includes the first iterator and excludes the last.",
      example:
        "For v = {4, 1, 3, 2}, std::sort(v.begin(), v.begin() + 3) sorts the first three values. The result is {1, 3, 4, 2}.",
      note: "end() denotes the position after the last element.",
      question: "Which range sorts the whole vector?",
      options: [
        "v.begin() to v.begin()",
        "v.begin() to v.end()",
        "v.end() to v.end()",
      ],
      answer: 1,
      practice: [
        {
          question: "Which header declares std::sort?",
          options: ["<algorithm>", "<string>", "<iostream>"],
          answer: 0,
          explanation: "Sorting belongs to the standard algorithms library.",
        },
        {
          question: "How many items are in [begin, begin + 4)?",
          options: ["5", "4", "3"],
          answer: 1,
          explanation: "The endpoint is excluded.",
        },
      ],
    },
    {
      title: "Maps and sets",
      text: "A std::set stores distinct keys. A std::map associates each key with a value. Both iterate in sorted key order by default.",
      example:
        "Insert 5, 2, 5 into a set and it contains 2 and 5. With a map, incrementing count[5] twice records frequency 2.",
      note: "Use find to check whether a map key exists without creating it.",
      question: "Which container stores unique keys without associated values?",
      options: ["std::queue", "std::vector", "std::set"],
      answer: 2,
      practice: [
        {
          question: "Insert 7, 7, 2, 7 into a set. What is its size?",
          options: ["2", "3", "4"],
          answer: 0,
          explanation: "Only 7 and 2 are distinct.",
        },
        {
          question: "Which container pairs names with scores by key?",
          options: ["std::map", "std::set of names", "std::queue of names"],
          answer: 0,
          explanation: "A map stores a value for each key.",
        },
      ],
    },
  ],
  course4: [
    {
      title: "Python strings",
      text: "Strings are immutable sequences. Methods such as strip, lower and replace return new strings. Chain them to clean input before comparing text.",
      example:
        'For name = "  Riya  ", name.strip().lower() produces "riya". The original name still contains its spaces.',
      note: "Assign the returned string if the cleaned value should replace the original.",
      question: "Which method removes surrounding whitespace?",
      options: ["strip()", "upper()", "splitlines()"],
      answer: 0,
      practice: [
        {
          question: 'What does "ABC".lower() return?',
          options: ['"ABC"', '"Abc"', '"abc"'],
          answer: 2,
          explanation:
            "The method converts all uppercase letters to lowercase.",
        },
        {
          question:
            'What is the original s after s = "hi" and s.upper() without assignment?',
          options: ["None", '"HI"', '"hi"'],
          answer: 2,
          explanation:
            "Strings are immutable and the return value was discarded.",
        },
      ],
    },
    {
      title: "Conditionals and truth values",
      text: "An if, elif and else chain runs the first matching branch. Python treats empty containers, numeric zero and None as false in a condition.",
      example:
        "With marks = 75, test marks >= 90 first and marks >= 60 second. The second branch runs and the else branch is skipped.",
      note: "Put specific conditions before broader conditions that would also match.",
      question: "Which value is false in a condition?",
      options: ['"0"', "[]", "[0]"],
      answer: 1,
      practice: [
        {
          question: "How many branches can run in one if/elif/else chain?",
          options: ["One", "All matching branches", "Always two"],
          answer: 0,
          explanation: "Evaluation stops at the first matching branch.",
        },
        {
          question: "Which value is truthy?",
          options: ["[False]", "None", "0"],
          answer: 0,
          explanation: "A nonempty list is truthy regardless of its contents.",
        },
      ],
    },
    {
      title: "Functions and return values",
      text: "Define a function with def. Parameters bind to arguments when called. return sends a value back and ends the current call.",
      example:
        "def square(x): return x * x gives 16 for square(4). The expression square(4) + 1 evaluates to 17.",
      note: "A function that finishes without an explicit return value returns None.",
      question: "What does square(5) return?",
      options: ["25", "10", "5"],
      answer: 0,
      practice: [
        {
          question:
            "A function prints 8 and has no return statement. What value does the call return?",
          options: ["8", '"8"', "None"],
          answer: 2,
          explanation: "Printing and returning are separate operations.",
        },
        {
          question: "What is square(3) + square(2) for square(x) = x*x?",
          options: ["25", "12", "13"],
          answer: 2,
          explanation: "Nine plus four gives thirteen.",
        },
      ],
    },
    {
      title: "Tuples and unpacking",
      text: "A tuple groups values in order. Its element references cannot be reassigned. Unpacking binds its components to separate names.",
      example:
        "For point = (3, 8), x, y = point sets x to 3 and y to 8. Writing x, y = y, x swaps them.",
      note: "A single-item tuple needs a trailing comma, as in (5,).",
      question: "Which expression creates a one-item tuple?",
      options: ["(7)", "[7]", "(7,)"],
      answer: 2,
      practice: [
        {
          question: "After a, b = (2, 9), what is b?",
          options: ["2", "(2, 9)", "9"],
          answer: 2,
          explanation: "The second component binds to b.",
        },
        {
          question: "Can t[0] be reassigned for a tuple t?",
          options: ["No", "Yes, always", "Only when t has two items"],
          answer: 0,
          explanation: "Tuple positions cannot be reassigned.",
        },
      ],
    },
    {
      title: "Sets and membership",
      text: "A set stores distinct hashable elements. Intersection keeps common elements. Union collects all distinct elements from either input.",
      example:
        "A = {1, 2, 3} and B = {2, 3, 4}. A & B gives {2, 3}. A - B gives {1}.",
      note: "Do not depend on a set having a particular iteration order.",
      question: "How many elements are in the union of A and B?",
      options: ["2", "4", "6"],
      answer: 1,
      practice: [
        {
          question: "What is {1,2} & {2,4}?",
          options: ["{1,4}", "{2}", "{1,2,4}"],
          answer: 1,
          explanation: "Only 2 occurs in both sets.",
        },
        {
          question: "What is {2,3,4} - {3}?",
          options: ["{}", "{3}", "{2,4}"],
          answer: 2,
          explanation: "Difference removes elements found in the other set.",
        },
      ],
    },
    {
      title: "List comprehensions",
      text: "A comprehension creates a list by evaluating an expression for each selected input. Read the for clause first, then the optional condition and the output expression.",
      example:
        "[x*x for x in range(6) if x % 2 == 0] selects 0, 2 and 4, then squares them to produce [0, 4, 16].",
      note: "A filter controls which elements enter the result. The expression controls their output values.",
      question: "What does [x+1 for x in range(2)] produce?",
      options: ["[0, 1]", "[2, 3]", "[1, 2]"],
      answer: 2,
      practice: [
        {
          question: "What does [x for x in range(5) if x > 2] produce?",
          options: ["[3,4,5]", "[2,3,4]", "[3,4]"],
          answer: 2,
          explanation: "The range ends at 4 and excludes 2 by the filter.",
        },
        {
          question: "What does [2*x for x in [1,3]] produce?",
          options: ["[1,3,1,3]", "[2,6]", "[3,5]"],
          answer: 1,
          explanation: "Multiply each item by two.",
        },
      ],
    },
    {
      title: "Exceptions",
      text: "A try block contains code that may raise an exception. A matching except block handles a known failure. A finally block runs as control leaves the statement.",
      example:
        'Calling int("ten") raises ValueError. Catching ValueError lets the program ask for digits instead of ending the conversion flow.',
      note: "Catch the most specific exception you can handle.",
      question: 'Which error does int("abc") raise?',
      options: ["KeyError", "IndexError", "ValueError"],
      answer: 2,
      practice: [
        {
          question: "Which block handles a matching error?",
          options: ["finally", "def", "except"],
          answer: 2,
          explanation:
            "The matching except clause receives control after the exception.",
        },
        {
          question: "Which exception arises from reading [1][3]?",
          options: ["IndexError", "ValueError", "KeyError"],
          answer: 0,
          explanation: "The list has only index zero.",
        },
      ],
    },
    {
      title: "Reading and writing files",
      text: "The with statement manages a file and closes it when the block ends. Mode r reads, w opens for writing and truncates an existing file, and a appends.",
      example:
        "With a file containing one line, opening it in append mode and writing a second line after the newline preserves both lines.",
      note: 'Specify encoding="utf-8" for portable text handling.',
      question: "Which mode adds text at the end?",
      options: ["r", "a", "w"],
      answer: 1,
      practice: [
        {
          question:
            "Which mode truncates an existing file when opened for writing?",
          options: ["a", "r", "w"],
          answer: 2,
          explanation: "Write mode starts with an empty file.",
        },
        {
          question: "What does with open(...) do upon leaving its block?",
          options: ["Renames the file", "Closes the file", "Deletes the file"],
          answer: 1,
          explanation: "The file context manager closes its resource.",
        },
      ],
    },
    {
      title: "Classes and instance methods",
      text: "A class groups data with behavior. The initializer __init__ sets up each instance. Inside a method, self refers to the instance receiving the call.",
      example:
        "An initializer sets self.score = 0. A method that adds 3 to self.score twice leaves that object with a score of 6.",
      note: "Store independent per-object state on self.",
      question: "Which method initializes a typical Python instance?",
      options: ["__str__", "__len__", "__init__"],
      answer: 2,
      practice: [
        {
          question:
            "Two objects each start at zero. Only a gains 5. What is b.score?",
          options: ["10", "5", "0"],
          answer: 2,
          explanation: "Each object owns its separate score attribute.",
        },
        {
          question:
            "Which expression accesses the current object's name in a conventional method?",
          options: ["class.name", "name.self", "self.name"],
          answer: 2,
          explanation: "The instance is bound to self.",
        },
      ],
    },
  ],
  course5: [
    {
      title: "SELECT and filtering",
      text: "SELECT chooses output columns. FROM identifies a table. WHERE keeps rows whose condition evaluates to true. Use parentheses to make compound conditions clear.",
      example:
        "SELECT name FROM students WHERE marks >= 75 returns the names for marks 75 and 92 but skips 74.",
      note: "Use >= when the cutoff itself must be included.",
      question: "Which condition includes exactly 60 and higher?",
      options: ["marks >= 60", "marks > 60", "marks < 60"],
      answer: 0,
      practice: [
        {
          question: "Which clause names the source table?",
          options: ["WHERE", "ORDER BY", "FROM"],
          answer: 2,
          explanation: "FROM identifies the rows available to the query.",
        },
        {
          question: "Which condition keeps marks from 60 through 80 inclusive?",
          options: [
            "marks > 60 AND marks < 80",
            "marks = 60",
            "marks BETWEEN 60 AND 80",
          ],
          answer: 2,
          explanation: "BETWEEN includes both endpoints.",
        },
      ],
    },
    {
      title: "Ordering and limiting results",
      text: "ORDER BY sorts the output. ASC puts smaller values first and DESC puts larger ones first. LIMIT restricts the number of returned rows in SQL dialects that support it.",
      example:
        "SELECT name FROM students ORDER BY marks DESC, id ASC LIMIT 2 returns the top two marks and breaks ties by smaller id.",
      note: "Include a unique final sort key for repeatable results.",
      question: "Which ordering gives the largest score first?",
      options: ["GROUP BY score", "score ASC", "score DESC"],
      answer: 2,
      practice: [
        {
          question: "How many rows can LIMIT 3 return from two matching rows?",
          options: ["0", "2", "3"],
          answer: 1,
          explanation: "A limit caps the result without creating extra rows.",
        },
        {
          question: "Which order places the earliest date first?",
          options: ["ASC", "DISTINCT", "DESC"],
          answer: 0,
          explanation:
            "Ascending chronological order runs from earliest to latest.",
        },
      ],
    },
    {
      title: "NULL and missing values",
      text: "NULL represents an unknown or missing value. Comparisons with NULL generally produce unknown, which WHERE does not keep. Use IS NULL to test for missing data.",
      example:
        "For scores 0, NULL and 8, WHERE score IS NULL selects only the missing score. COALESCE(score, 0) displays 0 in its place.",
      note: "COALESCE returns its first non-NULL argument.",
      question: "How do you select missing phone numbers?",
      options: ["phone = 0", "phone IS NULL", "phone = NULL"],
      answer: 1,
      practice: [
        {
          question: "What is COALESCE(NULL, 0, 5)?",
          options: ["5", "NULL", "0"],
          answer: 2,
          explanation: "Zero is the first non-null argument.",
        },
        {
          question: "How many values pass IS NOT NULL in [0, NULL, 2]?",
          options: ["3", "2", "1"],
          answer: 1,
          explanation: "Both zero and two are present.",
        },
      ],
    },
    {
      title: "Database normalization",
      text: "Normalization organizes related facts to reduce duplication and inconsistent updates. Identify which attributes depend on each key, then separate independent facts into related tables.",
      example:
        "If every enrollment copies a course title, a rename touches many rows. Keep the title once in Courses and reference course_id from Enrollments.",
      note: "A single fact stored in several rows can create an update anomaly.",
      question: "Where should a title determined only by course_id live?",
      options: ["Courses", "Every student row", "Every enrollment row"],
      answer: 0,
      practice: [
        {
          question:
            "What problem occurs when one copy of a repeated title is left unchanged?",
          options: ["Syntax error", "Update anomaly", "Timeout"],
          answer: 1,
          explanation: "The copies now disagree about the same fact.",
        },
        {
          question:
            "Which column links enrollments to a separate Courses table?",
          options: ["Student age", "Total marks", "course_id"],
          answer: 2,
          explanation:
            "The course identifier references the related course row.",
        },
      ],
    },
    {
      title: "Indexes",
      text: "An index stores keys with references to table rows. A suitable index can narrow a lookup without scanning every row. Writes must also maintain the index.",
      example:
        "A sorted index on student_id helps locate one student among thousands. Searching by an unrelated column may still require a scan.",
      note: "An index costs storage and can slow inserts and updates.",
      question: "Which index best matches a search by email alone?",
      options: ["An email index", "A birth year index", "A city index"],
      answer: 0,
      practice: [
        {
          question: "Which operation may cost more when many indexes exist?",
          options: [
            "Inserting a row",
            "Formatting a date literal",
            "Reading a constant",
          ],
          answer: 0,
          explanation: "Each relevant index must be updated.",
        },
        {
          question:
            "Which condition is a natural fit for a sorted score index?",
          options: [
            "score BETWEEN 70 AND 80",
            "city = 'Delhi'",
            "name IS NULL",
          ],
          answer: 0,
          explanation:
            "A sorted index can locate a contiguous range of scores.",
        },
      ],
    },
    {
      title: "Transactions and ACID",
      text: "A transaction groups related changes. Atomicity keeps them together, consistency respects constraints, isolation controls concurrent effects and durability preserves committed work.",
      example:
        "Reserving a classroom and recording the booking should succeed together. If recording fails, roll back the reservation so the room remains available.",
      note: "COMMIT accepts the transaction. ROLLBACK cancels its uncommitted changes.",
      question: "Which property gives all-or-nothing behavior?",
      options: ["Isolation", "Atomicity", "Durability"],
      answer: 1,
      practice: [
        {
          question: "Which command cancels uncommitted changes?",
          options: ["ROLLBACK", "SELECT", "COMMIT"],
          answer: 0,
          explanation: "Rollback restores the earlier transaction state.",
        },
        {
          question:
            "Which ACID property protects committed changes across failures?",
          options: ["Isolation", "Durability", "Atomicity"],
          answer: 1,
          explanation: "Durability concerns persistence after commit.",
        },
      ],
    },
    {
      title: "Subqueries",
      text: "A query nested inside another query can produce a value or a set of rows. A scalar subquery used in a comparison must return at most one row and one column.",
      example:
        "SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students) keeps only 90 when the marks are 50, 70 and 90.",
      note: "Calculate the inner result first when tracing an independent subquery.",
      question: "What average does the inner query produce?",
      options: ["50", "90", "70"],
      answer: 2,
      practice: [
        {
          question:
            "Which operator can test membership in a multirow subquery?",
          options: ["IS NULL", "ORDER BY", "IN"],
          answer: 2,
          explanation: "IN checks the value against the result set.",
        },
        {
          question: "For marks 10, 20, 30, how many exceed the average?",
          options: ["3", "1", "2"],
          answer: 1,
          explanation: "The average is 20 and only 30 exceeds it.",
        },
      ],
    },
    {
      title: "Views",
      text: "A standard SQL view gives a stored query a name. Querying it exposes the selected columns and rows from its underlying tables. A materialized view stores a result separately.",
      example:
        "CREATE VIEW active_courses AS SELECT id, title FROM courses WHERE active = 1 exposes the ID and title of each active course.",
      note: "A regular view generally reflects changes in its base tables on the next query.",
      question: "Which column does this view expose?",
      options: ["active", "instructor_email", "title"],
      answer: 2,
      practice: [
        {
          question: "Which statement defines a named SQL view?",
          options: ["DROP VIEW", "CREATE VIEW", "DELETE FROM"],
          answer: 1,
          explanation: "CREATE VIEW gives the query a reusable name.",
        },
        {
          question: "What commonly distinguishes a materialized view?",
          options: [
            "It stores query results",
            "It removes the base table",
            "It forbids all columns",
          ],
          answer: 0,
          explanation: "Materialized results require a refresh mechanism.",
        },
      ],
    },
    {
      title: "Window functions",
      text: "A window function computes across related rows while keeping each row in the output. PARTITION BY creates independent groups and ORDER BY sets their order.",
      example:
        "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY marks DESC, id) assigns 1 and 2 to two CSE students and starts at 1 again for IT.",
      note: "GROUP BY collapses rows into groups. Window functions preserve row detail.",
      question: "What restarts the numbering for each department?",
      options: ["WHERE marks > 0", "PARTITION BY dept", "LIMIT 1"],
      answer: 1,
      practice: [
        {
          question:
            "Five input rows receive ROW_NUMBER without filtering. How many rows remain?",
          options: ["1", "5", "0"],
          answer: 1,
          explanation: "The function annotates each existing row.",
        },
        {
          question: "What is the first ROW_NUMBER in a new partition?",
          options: ["Previous partition size", "0", "1"],
          answer: 2,
          explanation: "Numbering restarts at one for each partition.",
        },
      ],
    },
  ],
  course6: [
    {
      title: "Kernel and system calls",
      text: "The kernel manages hardware and shared resources. Applications request privileged services through system calls. The processor switches into kernel mode to perform protected work.",
      example:
        "A program reads a file. The kernel checks the descriptor, retrieves the requested bytes and returns the number of bytes read to the caller.",
      note: "A system call can change privilege mode without switching to a different process.",
      question: "Which component manages privileged device operations?",
      options: ["Kernel", "Text editor", "Compiler"],
      answer: 0,
      practice: [
        {
          question: "How does an application request a protected OS service?",
          options: ["System call", "Variable declaration", "Comment"],
          answer: 0,
          explanation: "A system call enters a controlled kernel interface.",
        },
        {
          question:
            "Does every system call require switching to another process?",
          options: ["Only on a single CPU", "Yes", "No"],
          answer: 2,
          explanation: "The same process can enter kernel mode and return.",
        },
      ],
    },
    {
      title: "Process states",
      text: "A ready process can run as soon as it gets CPU time. A running process is executing. A blocked process waits for an event such as I/O completion.",
      example:
        "A running process requests a disk read and blocks. When the disk finishes, the process becomes ready. The scheduler later selects it to run.",
      note: "Ready means waiting for CPU time. Blocked means waiting for another event.",
      question: "Which state follows I/O completion before dispatch?",
      options: ["Blocked", "Ready", "Terminated"],
      answer: 1,
      practice: [
        {
          question:
            "Which state describes a task waiting only for CPU allocation?",
          options: ["Terminated", "Ready", "Blocked"],
          answer: 1,
          explanation:
            "A ready task has no event dependency preventing execution.",
        },
        {
          question: "What happens when a running task waits for disk input?",
          options: [
            "It keeps the CPU by definition",
            "It blocks",
            "It terminates permanently",
          ],
          answer: 1,
          explanation:
            "The scheduler can run another ready task during the wait.",
        },
      ],
    },
    {
      title: "Context switching",
      text: "The operating system saves the current execution state and restores another task's saved state. This lets tasks resume from the point where they stopped.",
      example:
        "A timer interrupts task A. The OS saves A's registers and program counter, loads B's state and resumes B.",
      note: "Switching consumes CPU time and may disturb cache locality.",
      question: "What records the next instruction address?",
      options: ["Program counter", "File name", "Page size"],
      answer: 0,
      practice: [
        {
          question: "Why save registers during a context switch?",
          options: [
            "Increase disk space",
            "Change the source code",
            "Resume the task correctly",
          ],
          answer: 2,
          explanation: "Register values are part of the execution state.",
        },
        {
          question: "What is one cost of excessive task switching?",
          options: [
            "More CPU overhead",
            "More available RAM automatically",
            "Fewer instructions to save",
          ],
          answer: 0,
          explanation: "Each switch spends time saving and restoring state.",
        },
      ],
    },
    {
      title: "Round robin scheduling",
      text: "Each ready process receives at most one quantum per turn. If a process still has CPU work remaining after the quantum, it rejoins the back of the ready queue.",
      example:
        "A and B arrive together in that order with bursts 5 and 2. For quantum 2, A runs 0–2, B runs 2–4 and A finishes at 7, ignoring overhead.",
      note: "A smaller quantum gives more frequent turns and may increase context-switch overhead.",
      question: "At what time does B finish here?",
      options: ["4", "7", "2"],
      answer: 0,
      practice: [
        {
          question:
            "A burst of 7 uses a quantum of 3. How many turns are needed?",
          options: ["2", "7", "3"],
          answer: 2,
          explanation: "The turns run for 3, 3 and 1 unit.",
        },
        {
          question:
            "Where does an unfinished round robin task go after a full quantum?",
          options: [
            "Terminated list",
            "Back of the ready queue",
            "Disk queue always",
          ],
          answer: 1,
          explanation: "Other ready tasks receive their turns first.",
        },
      ],
    },
    {
      title: "Mutexes and semaphores",
      text: "A mutex gives its owner exclusive access to a critical section. A counting semaphore tracks available permits. A wait takes a permit when possible and a signal returns one.",
      example:
        "A lab with three printers starts with three permits. After three tasks acquire permits, a fourth waits until a task releases one.",
      note: "Choose a counting semaphore to track several interchangeable resources.",
      question: "How many permits remain after two printers are acquired?",
      options: ["1", "3", "2"],
      answer: 0,
      practice: [
        {
          question:
            "A semaphore starts at 2. Two successful waits occur. How many permits remain?",
          options: ["1", "0", "2"],
          answer: 1,
          explanation: "Each successful wait takes one permit.",
        },
        {
          question:
            "Which primitive provides exclusive ownership of a critical section?",
          options: ["Time quantum", "Page table", "Mutex"],
          answer: 2,
          explanation: "A mutex permits one owner at a time.",
        },
      ],
    },
    {
      title: "Deadlock",
      text: "Deadlock occurs when tasks wait indefinitely for resources held by one another. The classic necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.",
      example:
        "Task A holds lock X and wants Y. Task B holds Y and wants X. Neither can complete unless the cycle is broken.",
      note: "Requiring every task to acquire locks in one global order prevents circular wait.",
      question: "Which condition does a fixed lock order target?",
      options: ["No preemption", "Mutual exclusion", "Circular wait"],
      answer: 2,
      practice: [
        {
          question:
            "A holds X and waits for Y. B holds Y and waits for X. What exists?",
          options: ["A completed request", "A wait cycle", "A free resource"],
          answer: 1,
          explanation: "Each task needs a resource held by the other.",
        },
        {
          question:
            "Which condition means a task keeps one resource while requesting another?",
          options: ["Preemption", "Fair scheduling", "Hold and wait"],
          answer: 2,
          explanation: "The task continues holding its first resource.",
        },
      ],
    },
    {
      title: "Page replacement",
      text: "When no free frame is available, the OS selects a page to evict. FIFO removes the earliest arrival. LRU removes the page used least recently.",
      example:
        "With two frames, access A, B, A, C. Before C, A was used more recently. LRU removes B, whereas FIFO removes A.",
      note: "A hit refreshes recency for LRU but does not change FIFO arrival order.",
      question: "Which page does LRU evict in the example?",
      options: ["C", "A", "B"],
      answer: 2,
      practice: [
        {
          question:
            "With two frames and references A, B, A, C, which page does FIFO remove?",
          options: ["A", "B", "C"],
          answer: 0,
          explanation: "A entered first and a hit does not change FIFO order.",
        },
        {
          question:
            "Two frames start empty. How many faults occur for X, X, Y?",
          options: ["3", "2", "1"],
          answer: 1,
          explanation: "The second X is a hit and Y is new.",
        },
      ],
    },
    {
      title: "Memory fragmentation",
      text: "Internal fragmentation is unused space inside an allocated block. External fragmentation occurs when free space is split into gaps that cannot satisfy a contiguous request.",
      example:
        "A 6 KB request placed in an 8 KB block wastes 2 KB internally. Separate free holes of 3 KB and 4 KB cannot hold one contiguous 6 KB allocation.",
      note: "Compare the largest free gap with the requested contiguous size.",
      question: "Which type describes wasted bytes inside a block?",
      options: ["Internal", "Neither", "External"],
      answer: 0,
      practice: [
        {
          question:
            "A 9 KB allocation occupies 12 KB. How much space is wasted internally?",
          options: ["3 KB", "9 KB", "21 KB"],
          answer: 0,
          explanation: "Subtract the requested size from the allocated size.",
        },
        {
          question:
            "Can holes of 2 KB and 5 KB hold one contiguous 6 KB request without rearrangement?",
          options: [
            "Yes, always",
            "Only if the smaller hole comes first",
            "No",
          ],
          answer: 2,
          explanation: "Neither individual gap is large enough.",
        },
      ],
    },
    {
      title: "Disk scheduling",
      text: "For a mechanical disk, request order affects head movement. FCFS follows arrival order. Shortest seek time first chooses the closest pending track.",
      example:
        "Starting at track 50 with requests 80, 45 and 60, SSTF visits 45, 60, 80. Total movement is 5 + 15 + 20 = 40 tracks.",
      note: "Add absolute differences between consecutive head positions.",
      question: "Which request does SSTF serve first here?",
      options: ["45", "60", "80"],
      answer: 0,
      practice: [
        {
          question: "How far does a head move from track 22 to 9?",
          options: ["9 tracks", "13 tracks", "31 tracks"],
          answer: 1,
          explanation: "Take the absolute difference.",
        },
        {
          question: "Starting at 40, FCFS visits 60 then 30. Total travel?",
          options: ["10 tracks", "30 tracks", "50 tracks"],
          answer: 2,
          explanation: "Add movements of 20 and 30.",
        },
      ],
    },
  ],
  course7: [
    {
      title: "IPv4 addresses",
      text: "An IPv4 address has 32 bits written as four decimal octets. Each octet contains eight bits and ranges from 0 through 255. A prefix length divides network and host bits.",
      example:
        "In 192.168.1.34/24, the first 24 bits identify the network. The last eight bits represent the host portion.",
      note: "A longer prefix leaves fewer host bits.",
      question: "How many bits are in an IPv4 address?",
      options: ["128", "32", "64"],
      answer: 1,
      practice: [
        {
          question: "Which decimal value is too large for an IPv4 octet?",
          options: ["255", "0", "256"],
          answer: 2,
          explanation: "Eight bits represent values from zero through 255.",
        },
        {
          question: "How many host bits remain in an IPv4 /24?",
          options: ["16", "8", "24"],
          answer: 1,
          explanation: "Subtract 24 prefix bits from 32.",
        },
      ],
    },
    {
      title: "Subnetting",
      text: "A prefix of length p leaves 32 − p IPv4 host bits and 2 raised to that number of total addresses. For typical broadcast subnets, reserve the network and broadcast addresses.",
      example:
        "A /26 leaves six host bits. That gives 64 total addresses and 62 conventional usable host addresses.",
      note: "The usual subtract-two host rule has exceptions such as /31 and /32.",
      question: "How many total addresses does a /26 contain?",
      options: ["64", "26", "62"],
      answer: 0,
      practice: [
        {
          question: "How many total addresses are in a /28?",
          options: ["16", "28", "14"],
          answer: 0,
          explanation: "Four host bits give 2 to the fourth power.",
        },
        {
          question: "How many conventional usable host addresses are in a /24?",
          options: ["256", "254", "24"],
          answer: 1,
          explanation:
            "Reserve the network and broadcast addresses out of 256.",
        },
      ],
    },
    {
      title: "Switches and routers",
      text: "A switch forwards local Ethernet frames using destination MAC addresses. A router forwards IP packets between networks according to its routing table.",
      example:
        "A laptop sends a frame to the local gateway when the destination lies outside its subnet. The router then chooses the next network hop.",
      note: "The destination MAC can change at each routed hop while the destination IP normally stays the same.",
      question: "Which device normally connects different IP networks?",
      options: ["Router", "Passive cable", "Layer 2 switch"],
      answer: 0,
      practice: [
        {
          question: "Which address guides ordinary Ethernet switch forwarding?",
          options: ["HTTP path", "TCP sequence number", "Destination MAC"],
          answer: 2,
          explanation: "A switch checks its MAC forwarding table.",
        },
        {
          question:
            "Where does a host typically send traffic outside its subnet?",
          options: ["Local file system", "Default gateway", "Loopback address"],
          answer: 1,
          explanation: "A gateway routes packets toward remote networks.",
        },
      ],
    },
    {
      title: "ARP and local delivery",
      text: "Address Resolution Protocol finds the link-layer address corresponding to an IPv4 address on a local network. Hosts cache the mappings to reduce repeated requests.",
      example:
        "For a remote website, the laptop resolves its local gateway's IPv4 address to a MAC address. The remote server is outside the local link.",
      note: "ARP resolves the next local hop.",
      question: "Which address does ARP discover on Ethernet?",
      options: ["Domain name", "TCP port", "MAC address"],
      answer: 2,
      practice: [
        {
          question:
            "For a remote destination, whose MAC address does a host usually resolve?",
          options: ["Remote web server", "Local gateway", "Remote database"],
          answer: 1,
          explanation: "The first Ethernet frame goes to the local next hop.",
        },
        {
          question: "Why cache ARP mappings?",
          options: [
            "Reduce repeated local queries",
            "Increase packet size",
            "Replace every router",
          ],
          answer: 0,
          explanation: "Known mappings can be reused until they expire.",
        },
      ],
    },
    {
      title: "DHCP configuration",
      text: "DHCP automatically leases network configuration to clients. A common initial exchange follows Discover, Offer, Request and Acknowledge.",
      example:
        "A laptop joins Wi-Fi, receives an offered address, requests it and receives confirmation with a lease duration, subnet information and gateway.",
      note: "Remember DORA for the initial DHCP exchange.",
      question: "Which DHCP message follows Discover in this sequence?",
      options: ["Offer", "Request", "Acknowledge"],
      answer: 0,
      practice: [
        {
          question:
            "Which message accepts a DHCP offer in the initial exchange?",
          options: ["Request", "Offer", "Discover"],
          answer: 0,
          explanation: "The client requests its selected configuration.",
        },
        {
          question: "What does a DHCP lease describe?",
          options: [
            "A file format",
            "Temporary use of network configuration",
            "Permanent hardware identity",
          ],
          answer: 1,
          explanation:
            "The assigned configuration is valid for a lease period.",
        },
      ],
    },
    {
      title: "HTTP requests and responses",
      text: "An HTTP request specifies a method, a target and headers, with an optional body. The response supplies a status code, headers and sometimes content.",
      example:
        "GET /courses retrieves the catalog. A successful response might contain status 200, Content-Type application/json and an array of courses.",
      note: "Content-Type describes the format of the message body.",
      question: "Which field tells a client that a response contains JSON?",
      options: ["Host", "Content-Type", "Content-Length"],
      answer: 1,
      practice: [
        {
          question: "What does a successful GET commonly return?",
          options: ["500", "200", "404"],
          answer: 1,
          explanation: "200 indicates a successful request.",
        },
        {
          question:
            "Where does an HTTP response place the actual JSON payload?",
          options: ["Method", "Body", "Status code"],
          answer: 1,
          explanation: "Headers describe the payload carried in the body.",
        },
      ],
    },
    {
      title: "Bandwidth and latency",
      text: "Bandwidth describes data capacity per unit time. Latency describes delay. Transmission time equals the number of bits divided by the bit rate, ignoring overhead.",
      example:
        "An 8 megabit file on a 2 megabit-per-second link takes 4 seconds to transmit before any additional delays.",
      note: "One byte contains eight bits. Convert units before dividing.",
      question: "How many megabits are in 3 decimal megabytes?",
      options: ["24", "12", "3"],
      answer: 0,
      practice: [
        {
          question: "How long does 20 Mb take at 5 Mb/s without overhead?",
          options: ["25 seconds", "4 seconds", "100 seconds"],
          answer: 1,
          explanation: "Divide the number of megabits by the rate.",
        },
        {
          question: "Which term describes communication delay?",
          options: ["Latency", "Capacity", "File size"],
          answer: 0,
          explanation:
            "Latency is the elapsed delay before information arrives.",
        },
      ],
    },
    {
      title: "Packet switching",
      text: "Packet switching divides a message into smaller units that share links with other traffic. Routers queue packets when several arrivals need the same outgoing link.",
      example:
        "Two transfers share a busy route. A short packet may wait behind a larger one, so even packets on the same path can have different delays.",
      note: "Queueing delay depends on current traffic and buffer occupancy.",
      question: "Which delay increases when a packet waits behind others?",
      options: ["Propagation distance", "Queueing delay", "Clock frequency"],
      answer: 1,
      practice: [
        {
          question:
            "Why can two packets on the same route experience different delays?",
          options: [
            "Different queue lengths",
            "Every packet reserves the whole link",
            "A different speed of light each time",
          ],
          answer: 0,
          explanation: "Other traffic changes how long packets wait.",
        },
        {
          question:
            "What happens when bursts exceed outgoing capacity and buffers fill?",
          options: [
            "Storage becomes unlimited",
            "Link speed doubles automatically",
            "Packets may be dropped",
          ],
          answer: 2,
          explanation: "A full queue cannot accept all arrivals.",
        },
      ],
    },
    {
      title: "TCP flow control",
      text: "Flow control keeps a sender from overwhelming a receiver. The receiver advertises how much additional data it can accept. The sender also respects congestion limits.",
      example:
        "With a 6 KB receive window and 4 KB already outstanding, the receive window allows 2 KB more if other limits permit.",
      note: "Flow control protects receiver capacity. Congestion control responds to network conditions.",
      question: "Which endpoint advertises available receive space?",
      options: ["Ethernet switch", "Receiver", "DNS resolver"],
      answer: 1,
      practice: [
        {
          question:
            "Window 10 KB and 7 KB outstanding. How much additional data fits?",
          options: ["17 KB", "3 KB", "7 KB"],
          answer: 1,
          explanation: "Subtract the outstanding amount from the window.",
        },
        {
          question: "Which limit is concerned with network congestion?",
          options: ["DNS TTL", "Receiver file name", "Congestion window"],
          answer: 2,
          explanation:
            "The congestion window restricts sending based on path conditions.",
        },
      ],
    },
  ],
  course8: [
    {
      title: "Cloud deployment models",
      text: "Public clouds offer infrastructure to many customers. A private cloud serves one organization. A hybrid design integrates private and public environments so workloads or data can move between them.",
      example:
        "A college runs a private teaching cloud and connects it to public compute instances for exam season. Together they form a hybrid setup.",
      note: "Deployment models describe where services run and who uses them. Service models describe what is managed.",
      question: "Which model combines integrated private and public clouds?",
      options: ["Private only", "Hybrid", "Public only"],
      answer: 1,
      practice: [
        {
          question: "Which environment is dedicated to one organization?",
          options: ["Public cloud only", "Private cloud", "Public DNS"],
          answer: 1,
          explanation: "A private cloud serves one organization.",
        },
        {
          question: "Which describes a deployment model?",
          options: ["Hybrid cloud", "SaaS", "PaaS"],
          answer: 0,
          explanation: "Hybrid describes how cloud environments are combined.",
        },
      ],
    },
    {
      title: "Virtual machines",
      text: "A hypervisor presents virtual CPU, memory and devices to guest operating systems. Multiple virtual machines can share one physical host while each runs its own kernel.",
      example:
        "A 32 GB host reserves 4 GB for itself. Three guests assigned 8 GB each use 24 GB, leaving 4 GB unassigned without overcommit.",
      note: "Budget memory for the host as well as the guests.",
      question: "Which component manages virtual machines?",
      options: ["DNS resolver", "Hypervisor", "SQL view"],
      answer: 1,
      practice: [
        {
          question:
            "How much RAM remains from 16 GB after 2 GB for the host and two 5 GB guests?",
          options: ["6 GB", "4 GB", "9 GB"],
          answer: 1,
          explanation: "Subtract two and ten from sixteen.",
        },
        {
          question: "What does each conventional VM typically run separately?",
          options: [
            "Physical building",
            "Physical motherboard",
            "Guest OS kernel",
          ],
          answer: 2,
          explanation: "A hypervisor supports independent guest kernels.",
        },
      ],
    },
    {
      title: "Containers and images",
      text: "An image packages application files and dependencies. A container is a running or stopped instance created from an image. Ordinary Linux containers on one host share the host kernel.",
      example:
        "Launching three instances of a web image produces three containers. Each can have a separate writable layer and process state.",
      note: "Keep persistent files outside the disposable container layer.",
      question: "What is the reusable package for starting containers?",
      options: ["Running process", "Network port", "Image"],
      answer: 2,
      practice: [
        {
          question:
            "Three containers start from one image. How many running instances were launched?",
          options: ["0", "3", "1"],
          answer: 1,
          explanation: "An image can create many independent instances.",
        },
        {
          question: "What do ordinary Linux containers on one host share?",
          options: [
            "Every writable file",
            "Host kernel",
            "Every process variable",
          ],
          answer: 1,
          explanation: "The OS kernel isolates container processes.",
        },
      ],
    },
    {
      title: "Serverless functions",
      text: "A function runs in response to an event while a provider manages the underlying servers. Calls may reuse an instance or start on a fresh instance.",
      example:
        "An HTTP request triggers a quiz function that validates answers, computes a score and returns JSON. A later call can run on a different machine.",
      note: "Save durable state in a persistent store instead of relying on process memory.",
      question: "Where should a function save lasting student progress?",
      options: [
        "Persistent database",
        "Temporary loop counter",
        "Local variable",
      ],
      answer: 0,
      practice: [
        {
          question: "What can invoke an HTTP function?",
          options: [
            "A local variable alone",
            "An incoming request",
            "A CSS selector alone",
          ],
          answer: 1,
          explanation:
            "The platform routes a matching request to the function.",
        },
        {
          question: "Why can an in-memory counter reset between calls?",
          options: [
            "Counters are always read-only",
            "A fresh instance can handle the next call",
            "All requests use one permanent process",
          ],
          answer: 1,
          explanation: "Function instances can be replaced at any time.",
        },
      ],
    },
    {
      title: "Regions and availability zones",
      text: "A region is a geographic area containing infrastructure. Availability zones provide separate failure domains within a region. Replicas in separate zones can help an application survive a localized outage.",
      example:
        "A course service runs in zones A and B. If A fails, a load balancer can direct requests to B provided B has capacity and can reach the data.",
      note: "A multi-zone design must also account for shared dependencies such as databases.",
      question: "Which placement reduces exposure to one zone failing?",
      options: [
        "Two folders on one disk",
        "Two processes on one host",
        "Two separate zones",
      ],
      answer: 2,
      practice: [
        {
          question: "Two replicas share one host. What can stop both?",
          options: [
            "A host failure",
            "Changing a label",
            "Receiving a normal request",
          ],
          answer: 0,
          explanation: "The same physical dependency affects both replicas.",
        },
        {
          question:
            "What must a surviving zone have to handle redirected traffic?",
          options: [
            "Only a different name",
            "Enough capacity and data access",
            "Zero available instances",
          ],
          answer: 1,
          explanation:
            "Healthy replicas still need resources and dependencies.",
        },
      ],
    },
    {
      title: "Backups and disaster recovery",
      text: "Recovery point objective (RPO) sets a target for tolerable data loss measured in time. Recovery time objective (RTO) sets a target for restoring service after an outage.",
      example:
        "A failure occurs at 10:00. The latest usable backup is from 09:45 and service resumes at 10:40. The observed data gap is 15 minutes and downtime is 40 minutes.",
      note: "Test restores to learn whether recovery objectives are achievable.",
      question: "Which objective concerns time to restore service?",
      options: ["RTO", "CPU utilization", "RPO"],
      answer: 0,
      practice: [
        {
          question:
            "Failure at 12:00 with latest backup at 11:50. What is the data gap?",
          options: ["10 minutes", "60 minutes", "50 minutes"],
          answer: 0,
          explanation: "The restore point is ten minutes before failure.",
        },
        {
          question: "Which target limits acceptable data loss in time?",
          options: ["RTO", "RPO", "TTL"],
          answer: 1,
          explanation:
            "The recovery point objective describes how far back recovery may go.",
        },
      ],
    },
    {
      title: "Caching and CDNs",
      text: "A content delivery network caches suitable responses at edge locations closer to users. A cache hit can serve a file locally. A miss may require contacting the origin.",
      example:
        "A class downloads the same course diagram. After the first request fills an edge cache, later requests there can reuse the image until it expires.",
      note: "Versioned filenames help clients fetch a changed asset while older copies remain cached.",
      question: "What is a request served from an existing cached copy called?",
      options: ["Cache hit", "Cache miss", "Cold start"],
      answer: 0,
      practice: [
        {
          question: "What happens on a typical CDN cache miss?",
          options: [
            "The edge serves an existing fresh copy",
            "The site is always deleted",
            "The edge fetches from an upstream source",
          ],
          answer: 2,
          explanation:
            "The edge needs a copy before it can respond from cache.",
        },
        {
          question: "Why give a changed image a new versioned filename?",
          options: [
            "Make it impossible to download",
            "Give it a different cache key",
            "Disable all network access",
          ],
          answer: 1,
          explanation: "Clients request the updated asset under a new name.",
        },
      ],
    },
    {
      title: "Monitoring and observability",
      text: "Metrics summarize behavior over time. Logs record individual events. Traces follow requests across components to show where time is spent.",
      example:
        "A dashboard shows rising response times. A trace attributes 850 ms of a 1,000 ms request to a database query. Logs identify the query involved.",
      note: "Use percentiles to see slow requests that an average may hide.",
      question: "Which signal follows a request across services?",
      options: ["Configuration file", "Trace", "Hourly count alone"],
      answer: 1,
      practice: [
        {
          question: "Which signal records individual events?",
          options: ["Logs", "A single monthly average", "A subnet mask"],
          answer: 0,
          explanation: "Logs capture individual event details.",
        },
        {
          question:
            "A database takes 300 ms of a 600 ms request. What share is that?",
          options: ["50%", "25%", "75%"],
          answer: 0,
          explanation: "300 divided by 600 is one half.",
        },
      ],
    },
    {
      title: "Kubernetes orchestration",
      text: "Kubernetes schedules pods onto nodes. A Deployment describes the desired replica count and manages updates. A Service offers a stable network endpoint for matching pods.",
      example:
        "A Deployment requests four replicas. If one disappears, the controller works to create a replacement, assuming the cluster has enough capacity.",
      note: "A pod is a scheduling unit that may contain more than one container.",
      question: "Which object manages replicated application updates?",
      options: ["DNS record", "Storage block", "Deployment"],
      answer: 2,
      practice: [
        {
          question:
            "Which Kubernetes object offers a stable endpoint for matching pods?",
          options: ["Service", "CPU core", "Container image"],
          answer: 0,
          explanation: "A Service directs traffic to its selected backends.",
        },
        {
          question:
            "A Deployment wants five replicas and three remain. How many replacements are needed?",
          options: ["5", "2", "3"],
          answer: 1,
          explanation: "The desired count exceeds the current count by two.",
        },
      ],
    },
  ],
};

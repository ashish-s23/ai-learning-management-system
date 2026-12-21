export const revision = {
  course0: [
    {
      note: "Keep the search interval inclusive. Set low = mid + 1 or high = mid − 1 after a failed comparison so the interval shrinks.",
      practice: [
        {
          question:
            "How many values remain after discarding 2, 5 and 8 from five values?",
          options: ["1", "3", "2"],
          answer: 2,
          explanation: "Five minus three leaves two candidates.",
        },
        {
          question:
            "Which update is safe when the middle value is too small in ascending order?",
          options: ["high = mid", "low = mid", "low = mid + 1"],
          answer: 2,
          explanation: "The middle value has already been ruled out.",
        },
      ],
    },
    {
      note: "Use push and pop for a stack, enqueue and dequeue for a queue. Check for an empty structure before removing an item.",
      practice: [
        {
          question: "A queue receives 4, 7, 9. What leaves first?",
          options: ["7", "4", "9"],
          answer: 1,
          explanation: "FIFO serves the earliest arrival.",
        },
        {
          question: "Push 2 and 5, pop once, then push 8. What is on top?",
          options: ["8", "2", "5"],
          answer: 0,
          explanation: "The pop removes 5 and the last push places 8 on top.",
        },
      ],
    },
    {
      note: "For adjacency lists, BFS runs in O(V + E). Mark nodes when enqueuing to avoid repeated work on cycles.",
      practice: [
        {
          question: "What is the distance from A to D in A–B–C–D?",
          options: ["2", "4", "3"],
          answer: 2,
          explanation:
            "Count edges along the path, excluding the starting vertex.",
        },
        {
          question: "When should BFS mark a node visited?",
          options: ["When enqueued", "After all layers", "Only at a leaf"],
          answer: 0,
          explanation: "Early marking prevents duplicate queue entries.",
        },
      ],
    },
  ],
  course1: [
    {
      note: "A feature must be available at prediction time. Using a future outcome as an input causes data leakage.",
      practice: [
        {
          question: "What is the label for predicting a house sale price?",
          options: ["Floor area", "Room count", "Sale price"],
          answer: 2,
          explanation: "The target is the value being predicted.",
        },
        {
          question: "Which trip feature leaks future information at departure?",
          options: ["Distance", "Departure hour", "Actual arrival time"],
          answer: 2,
          explanation: "Actual arrival is known only at the end.",
        },
      ],
    },
    {
      note: "Fit transformations such as scaling on training examples, then reuse them on validation and test examples.",
      practice: [
        {
          question: "Which pattern suggests overfitting?",
          options: [
            "High training and low validation accuracy",
            "Low accuracy on both",
            "Identical high scores",
          ],
          answer: 0,
          explanation: "The large gap suggests poor generalization.",
        },
        {
          question: "Which split should stay untouched during tuning?",
          options: ["Training", "Test", "Validation"],
          answer: 1,
          explanation: "The final evaluation needs independent examples.",
        },
      ],
    },
    {
      note: "Precision = TP / (TP + FP). Recall = TP / (TP + FN). False negatives reduce recall.",
      practice: [
        {
          question: "Six of eight alerts are correct. What is precision?",
          options: ["60%", "80%", "75%"],
          answer: 2,
          explanation: "Divide 6 by 8.",
        },
        {
          question:
            "Three of twelve actual positives are missed. What is recall?",
          options: ["50%", "25%", "75%"],
          answer: 2,
          explanation: "Nine were found out of twelve.",
        },
      ],
    },
  ],
  course2: [
    {
      note: "A path identifies a resource. A method states the action. Use query parameters for filters such as department.",
      practice: [
        {
          question: "Which route creates a student in this API?",
          options: ["GET /students", "POST /students", "DELETE /students"],
          answer: 1,
          explanation: "POST submits a new record to the collection.",
        },
        {
          question: "Which request changes just one field?",
          options: ["GET", "DELETE", "PATCH"],
          answer: 2,
          explanation: "PATCH describes a partial update.",
        },
      ],
    },
    {
      note: "Middleware order matters. Finish a response or pass control onward. A handler that does neither can leave a request waiting.",
      practice: [
        {
          question: "What parses a JSON body in Express?",
          options: ["res.send()", "express.json()", "app.listen()"],
          answer: 1,
          explanation: "The JSON parser fills req.body.",
        },
        {
          question: "Where should a parser be registered?",
          options: [
            "After sending the response",
            "After all routes",
            "Before the dependent route",
          ],
          answer: 2,
          explanation: "The parser must run before the route reads the body.",
        },
      ],
    },
    {
      note: "Remember the code families. 2xx means success, 4xx signals a client-side problem and 5xx signals a server error.",
      practice: [
        {
          question: "What code fits an unknown student ID?",
          options: ["404", "500", "201"],
          answer: 0,
          explanation: "The requested resource was not found.",
        },
        {
          question: "Which code fits malformed input?",
          options: ["400", "200", "201"],
          answer: 0,
          explanation: "A malformed request is a client error.",
        },
      ],
    },
  ],
  course3: [
    {
      note: "Use i < n for a zero-based loop. Accessing a[n] in an n-element array goes out of bounds.",
      practice: [
        {
          question: "Last index of an array of length 8?",
          options: ["8", "7", "6"],
          answer: 1,
          explanation: "Subtract one from the length.",
        },
        {
          question: "How many entries does a full scan of 12 items visit?",
          options: ["12", "11", "1"],
          answer: 0,
          explanation: "A full scan visits every entry once.",
        },
      ],
    },
    {
      note: "Pass small values by value for a local copy. Use const T& for read-only access to a larger object.",
      practice: [
        {
          question: "Which parameter makes an independent integer copy?",
          options: ["int x", "int& x", "const int& x"],
          answer: 0,
          explanation: "A value parameter receives a copy.",
        },
        {
          question:
            "If inc takes int x by value and n is 4, what is n after inc(n)?",
          options: ["5", "0", "4"],
          answer: 2,
          explanation: "Only the local copy changes.",
        },
      ],
    },
    {
      note: "Encapsulation combines data with methods that preserve valid state. A static data member belongs to the class as a whole.",
      practice: [
        {
          question: "What restricts direct external access to a field?",
          options: ["private", "return", "public"],
          answer: 0,
          explanation:
            "Private access limits direct use to class members and friends.",
        },
        {
          question: "Which member is shared by all objects of a class?",
          options: ["Per-object field", "Static data member", "Local variable"],
          answer: 1,
          explanation: "A static data member has one shared instance.",
        },
      ],
    },
  ],
  course4: [
    {
      note: "A slice makes a shallow copy. Nested objects can still be shared. Use len(a) for the item count.",
      practice: [
        {
          question: "For [2,4,6], which expression returns 6?",
          options: ["a[0]", "a[1]", "a[-1]"],
          answer: 2,
          explanation: "Index −1 starts at the last element.",
        },
        {
          question: "What is [2,4,6][1:1]?",
          options: ["[]", "[2]", "[4]"],
          answer: 0,
          explanation: "The start equals the excluded stop.",
        },
      ],
    },
    {
      note: "A negative step counts down. For example, range(5, 0, -2) produces 5, 3, 1.",
      practice: [
        {
          question: "What is the sum of range(1,4)?",
          options: ["6", "10", "3"],
          answer: 0,
          explanation: "Add 1, 2 and 3.",
        },
        {
          question: "Which keyword skips only the current iteration?",
          options: ["break", "continue", "return"],
          answer: 1,
          explanation: "Continue advances to the next iteration.",
        },
      ],
    },
    {
      note: "Dictionary keys must be hashable. Strings and integers work as keys. Membership with in checks keys by default.",
      practice: [
        {
          question: "How many distinct keys appear when counting banana?",
          options: ["6", "2", "3"],
          answer: 2,
          explanation: "The keys are b, a and n.",
        },
        {
          question: "What does {}.get('x', 0) return?",
          options: ["0", "1", "An exception"],
          answer: 0,
          explanation: "The supplied fallback applies when x is missing.",
        },
      ],
    },
  ],
  course5: [
    {
      note: "A composite key uses several columns together. A foreign key can repeat when many child rows point to one parent.",
      practice: [
        {
          question: "Can two orders reference the same customer?",
          options: ["Yes", "Never", "Only for NULL IDs"],
          answer: 0,
          explanation: "One customer may have many orders.",
        },
        {
          question: "Which is forbidden in a primary key?",
          options: ["An integer", "NULL", "A text value"],
          answer: 1,
          explanation: "Every primary key component must have a value.",
        },
      ],
    },
    {
      note: "To keep unmatched left rows, put right-side match conditions in ON. A WHERE test on right-side values can remove NULL rows.",
      practice: [
        {
          question: "Which join preserves customers without orders?",
          options: [
            "LEFT JOIN from customers",
            "INNER JOIN",
            "CROSS JOIN with an empty table",
          ],
          answer: 0,
          explanation: "The left table retains its unmatched rows.",
        },
        {
          question:
            "A customer has four orders. How many matching pairs are there?",
          options: ["1", "0", "4"],
          answer: 2,
          explanation: "Each order pairs with the same customer.",
        },
      ],
    },
    {
      note: "SUM adds values and AVG computes the mean of non-NULL values. A WHERE filter can reduce the rows before aggregation.",
      practice: [
        {
          question: "COUNT(score) on 5, NULL, 9 equals what?",
          options: ["3", "2", "14"],
          answer: 1,
          explanation: "The NULL score is ignored.",
        },
        {
          question: "Which clause removes rows before grouping?",
          options: ["WHERE", "HAVING", "ORDER BY"],
          answer: 0,
          explanation: "WHERE runs before GROUP BY.",
        },
      ],
    },
  ],
  course6: [
    {
      note: "A critical section accesses shared state. Lock before reading and release after writing so the whole update is protected.",
      practice: [
        {
          question: "What protects a critical section from simultaneous entry?",
          options: ["Page table", "Mutex", "Scheduler queue"],
          answer: 1,
          explanation: "A mutex allows one holder at a time.",
        },
        {
          question: "Which is usually shared by threads in one process?",
          options: ["Heap", "Program counter", "Stack pointer"],
          answer: 0,
          explanation: "Threads share the process address space.",
        },
      ],
    },
    {
      note: "Response time = first CPU start − arrival. Turnaround includes all waiting and execution until completion.",
      practice: [
        {
          question:
            "A job arrives at 2 and finishes at 11. What is turnaround?",
          options: ["11", "9", "13"],
          answer: 1,
          explanation: "Subtract arrival from completion.",
        },
        {
          question:
            "Which policy rotates through ready jobs using a time quantum?",
          options: ["FCFS", "Round robin", "Non-preemptive shortest job first"],
          answer: 1,
          explanation: "A ready job rejoins the queue when its slice expires.",
        },
      ],
    },
    {
      note: "Page number = floor(address / page size). Offset = address modulo page size. Both page and frame numbering start at zero.",
      practice: [
        {
          question: "For page size 100 and address 245, what is the offset?",
          options: ["2", "45", "245"],
          answer: 1,
          explanation: "245 leaves remainder 45 when divided by 100.",
        },
        {
          question: "Where does the CPU find the page-to-frame mapping?",
          options: ["File name", "Ready queue", "Page table"],
          answer: 2,
          explanation: "The page table records frame mappings.",
        },
      ],
    },
  ],
  course7: [
    {
      note: "Remember the units in order. Application data travels in a transport segment or datagram, an IP packet and a link frame.",
      practice: [
        {
          question:
            "What identifies an application endpoint at the transport layer?",
          options: ["MAC address", "Frame size", "Port number"],
          answer: 2,
          explanation: "Ports help deliver traffic to the correct process.",
        },
        {
          question: "Which is an application protocol?",
          options: ["HTTP", "TCP", "IP"],
          answer: 0,
          explanation: "HTTP defines application requests and responses.",
        },
      ],
    },
    {
      note: "TCP preserves byte order without preserving message boundaries. UDP preserves datagram boundaries but can lose or reorder packets.",
      practice: [
        {
          question: "Which protocol may deliver datagrams out of order?",
          options: ["TCP byte stream", "UDP", "Neither"],
          answer: 1,
          explanation: "UDP provides no ordering guarantee.",
        },
        {
          question: "What can TCP do when data is lost?",
          options: [
            "Ignore every loss",
            "Change the DNS name",
            "Retransmit missing bytes",
          ],
          answer: 2,
          explanation: "TCP uses retransmission to recover missing data.",
        },
      ],
    },
    {
      note: "DNS answers can stay cached until the TTL expires. MX records identify mail servers for a domain.",
      practice: [
        {
          question:
            "How much TTL remains after 40 seconds of a 120-second TTL?",
          options: ["40 s", "80 s", "120 s"],
          answer: 1,
          explanation: "Subtract the elapsed time from the original TTL.",
        },
        {
          question: "Which record maps a name to an IPv4 address?",
          options: ["A", "AAAA", "MX"],
          answer: 0,
          explanation: "An A record stores IPv4 data.",
        },
      ],
    },
  ],
  course8: [
    {
      note: "Think about what the customer manages. IaaS includes guest OS management, PaaS focuses on application code and SaaS focuses on using software.",
      practice: [
        {
          question: "Which service gives you a VM to manage?",
          options: ["IaaS", "SaaS", "PaaS"],
          answer: 0,
          explanation: "An IaaS user manages the guest operating system.",
        },
        {
          question: "An online spreadsheet is which model?",
          options: ["SaaS", "PaaS", "IaaS"],
          answer: 0,
          explanation: "The user consumes a finished application.",
        },
      ],
    },
    {
      note: "Scaling out adds replicas. Scaling in removes them. A shared database can limit total throughput even as web servers increase.",
      practice: [
        {
          question: "Which component distributes incoming requests?",
          options: ["Load balancer", "Text editor", "Block volume"],
          answer: 0,
          explanation: "A load balancer selects a healthy target.",
        },
        {
          question:
            "Four servers each handle 50 requests per second. Ideal combined rate?",
          options: ["200", "100", "250"],
          answer: 0,
          explanation: "Multiply four by fifty assuming no bottleneck.",
        },
      ],
    },
    {
      note: "Object stores use keys, file systems use paths and block devices expose disk blocks. A backup is a separate recoverable copy.",
      practice: [
        {
          question: "Which storage naturally exposes shared directories?",
          options: ["File storage", "Object keys", "Block volume alone"],
          answer: 0,
          explanation: "File storage provides a directory hierarchy.",
        },
        {
          question: "Which model retrieves photos by object key?",
          options: ["CPU cache", "Object storage", "Raw block address"],
          answer: 1,
          explanation: "Objects are named and fetched by key.",
        },
      ],
    },
  ],
};

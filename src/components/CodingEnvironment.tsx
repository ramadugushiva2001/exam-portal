import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  Play, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Code,
  ArrowLeft,
  Clock,
  Target,
  Lightbulb
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function CodingEnvironment() {
  const navigate = useNavigate();
  const { questionId } = useParams();
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState([]);

  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "c", label: "C" },
    { value: "csharp", label: "C#" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" }
  ];

  const codingProblems = {
    1: {
      title: "Two Sum",
      difficulty: "Easy",
      description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
      examples: [
        { input: "[2,7,11,15], target = 9", output: "[0,1]" },
        { input: "[3,2,4], target = 6", output: "[1,2]" }
      ],
      testCases: [
        { input: "[2,7,11,15], 9", expected: "[0,1]" },
        { input: "[3,2,4], 6", expected: "[1,2]" },
        { input: "[3,3], 6", expected: "[0,1]" }
      ],
      starterCode: {
        javascript: `function twoSum(nums, target) {
    // Your code here
    
}`,
        python: `def two_sum(nums, target):
    # Your code here
    pass`,
        java: `public int[] twoSum(int[] nums, int target) {
    // Your code here
    return new int[0];
}`,
        cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    // Your code here
    return {};
}`
      }
    },
    2: {
      title: "Valid Parentheses",
      difficulty: "Easy",
      description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      examples: [
        { input: '"()"', output: "true" },
        { input: '"()[]"', output: "true" },
        { input: '"([)]"', output: "false" }
      ],
      testCases: [
        { input: '"()"', expected: "true" },
        { input: '"()[]"', expected: "true" },
        { input: '"([)]"', expected: "false" }
      ],
      starterCode: {
        javascript: `function isValid(s) {
    // Your code here
    
}`,
        python: `def is_valid(s):
    # Your code here
    pass`,
        java: `public boolean isValid(String s) {
    // Your code here
    return false;
}`,
        cpp: `bool isValid(string s) {
    // Your code here
    return false;
}`
      }
    }
  };

  const currentProblem = codingProblems[questionId] || codingProblems[1];

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    setCode(currentProblem.starterCode[language] || "");
  };

  const runCode = async () => {
    setIsRunning(true);
    
    // Simulate code execution
    setTimeout(() => {
      const mockResults = currentProblem.testCases.map((testCase, index) => ({
        id: index + 1,
        input: testCase.input,
        expected: testCase.expected,
        actual: testCase.expected, // Mock: assume correct for demo
        passed: Math.random() > 0.3 // Random pass/fail for demo
      }));
      
      setTestResults(mockResults);
      setOutput("Code executed successfully!\n\nTest Results:\n" + 
        mockResults.map(result => 
          `Test ${result.id}: ${result.passed ? 'PASSED' : 'FAILED'}`
        ).join('\n')
      );
      setIsRunning(false);
    }, 2000);
  };

  const resetCode = () => {
    setCode(currentProblem.starterCode[selectedLanguage] || "");
    setOutput("");
    setTestResults([]);
  };

  const submitSolution = () => {
    // Simulate submission
    const passedTests = testResults.filter(test => test.passed).length;
    const totalTests = testResults.length;
    
    if (passedTests === totalTests) {
      setOutput("✅ Solution Accepted!\nAll test cases passed.");
    } else {
      setOutput(`❌ Solution not accepted.\n${passedTests}/${totalTests} test cases passed.`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => navigate('/practice')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Practice
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{currentProblem.title}</h1>
              <div className="flex items-center space-x-2 mt-1">
                <Badge className={currentProblem.difficulty === 'Easy' ? 'bg-success' : 
                                currentProblem.difficulty === 'Medium' ? 'bg-warning' : 'bg-destructive'}>
                  {currentProblem.difficulty}
                </Badge>
                <span className="text-sm text-muted-foreground">Coding Problem</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Description */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-5 w-5" />
                Problem Description
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground">{currentProblem.description}</p>
              
              <div>
                <h4 className="font-medium mb-2">Examples:</h4>
                <div className="space-y-2">
                  {currentProblem.examples.map((example, index) => (
                    <div key={index} className="bg-muted p-3 rounded-lg">
                      <div className="text-sm">
                        <strong>Input:</strong> {example.input}
                      </div>
                      <div className="text-sm">
                        <strong>Output:</strong> {example.output}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {testResults.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Test Results:</h4>
                  <div className="space-y-2">
                    {testResults.map((result) => (
                      <div key={result.id} className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">Test {result.id}</span>
                        {result.passed ? (
                          <CheckCircle className="h-4 w-4 text-success" />
                        ) : (
                          <XCircle className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Code Editor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Code className="mr-2 h-5 w-5" />
                  Code Editor
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={resetCode}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={runCode}
                    disabled={isRunning}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {isRunning ? "Running..." : "Run"}
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={submitSolution}
                    disabled={testResults.length === 0}
                  >
                    Submit
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={code || currentProblem.starterCode[selectedLanguage] || ""}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Write your code here..."
                className="min-h-96 font-mono text-sm"
              />
              
              {output && (
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Output:</h4>
                  <pre className="text-sm whitespace-pre-wrap">{output}</pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Hints Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="mr-2 h-5 w-5" />
              Hints & Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <h5 className="font-medium mb-2">Time Complexity</h5>
                <p className="text-sm text-muted-foreground">
                  Consider the efficiency of your algorithm. Can you solve it in O(n) time?
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h5 className="font-medium mb-2">Space Complexity</h5>
                <p className="text-sm text-muted-foreground">
                  Think about the extra space your solution uses. Is it optimal?
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h5 className="font-medium mb-2">Edge Cases</h5>
                <p className="text-sm text-muted-foreground">
                  Don't forget to handle edge cases like empty inputs or boundary values.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
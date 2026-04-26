// 导入学生信息的脚本
const students = [
    { name: '张嘉恒', classType: '国高备考1V1', grade: '初三' },
    { name: '黄书宸', classType: '雅思1V1', grade: '大三' },
    { name: '柯欣妤', classType: 'AP-1V1 雅思1V1', grade: '高三' },
    { name: '施弘湛', classType: 'Unlock预备1V1', grade: '初三' },
    { name: '李简', classType: 'ALevel-1V1', grade: '高三' },
    { name: '岳靖宇（森马）', classType: '雅思1V1', grade: '高三' },
    { name: '薛佳怡（森马）', classType: '雅思1V1', grade: '高三' },
    { name: '黄符翰林（森马）', classType: '雅思1V1', grade: '高三' },
    { name: '张博鑫&张博奕', classType: 'Unlock预备1V2', grade: '初一' },
    { name: '何欣诺', classType: 'Unlock预备1V1', grade: '初三' },
    { name: '廖家欣', classType: '综合英语1V1', grade: '初三' },
    { name: '张浩哲', classType: '雅思1V1', grade: '大一' }
];

// 读取现有学生数据
let allStudents = JSON.parse(localStorage.getItem('students')) || [];

// 导入学生信息
let importedCount = 0;
students.forEach(studentData => {
    // 查找或创建学生
    let student = allStudents.find(s => s.name === studentData.name);
    if (!student) {
        student = {
            name: studentData.name,
            age: '',
            level: 'intermediate',
            goal: '提高英语水平',
            startDate: new Date().toISOString().split('T')[0],
            photo: '',
            notes: `班型: ${studentData.classType}, 年级: ${studentData.grade}`,
            studyTime: {
                listening: 0,
                speaking: 0,
                reading: 0,
                writing: 0
            },
            courseInfo: studentData.classType,
            growthMessage: '',
            progress: {
                listening: 0,
                speaking: 0,
                reading: 0,
                writing: 0
            },
            timeline: [],
            exams: [],
            courses: []
        };
        allStudents.push(student);
        
        // 添加初始时间线项目
        student.timeline.push({
            title: '开始学习',
            content: '开始学习之旅',
            date: student.startDate
        });
        
        importedCount++;
    } else {
        // 更新现有学生信息
        student.notes = `班型: ${studentData.classType}, 年级: ${studentData.grade}`;
        student.courseInfo = studentData.classType;
    }
});

// 保存到本地存储
localStorage.setItem('students', JSON.stringify(allStudents));

console.log(`成功导入 ${importedCount} 条学生信息`);
console.log(`总学生数: ${allStudents.length}`);

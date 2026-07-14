// 职场反歧视 —— 晓雯与那句"打算啥时候生"
// 小人物在时代的选择：一个现代姑娘，面对面试里的婚育拷问

VAR courage = 4
VAR aware = 0
VAR pushed = 0
VAR reported = 0

-> start

=== start ===
今年，你叫晓雯，名校毕业，去一家大公司面试。
面试官翻着你的简历，忽然笑："挺优秀的。你……打算啥时候结婚生孩子？"
你愣了。这跟工作有什么关系？

* 这问题不合适吧
  ~ courage += 8
  ~ aware += 5
  -> push_back
* 我暂时没计划
  ~ aware += 2
  -> soft_answer
* 我打算明年就生
  ~ aware -= 3
  -> honest

=== push_back ===
你说："我的能力和婚育无关，您能就岗位问吗？"
面试官脸色一沉："现在年轻人，不懂配合。"

* 你坚持要岗位相关的回答
  ~ courage += 8
  ~ pushed += 1
  -> stand_firm
* 你怕丢了offer，转了弯
  ~ courage -= 3
  -> soft_answer

=== soft_answer ===
你说没计划，心里却记下这一笔。回去你查了：法律禁止问婚育。

* 你越想越气，决定举报
  ~ aware += 8
  ~ reported += 1
  -> report
* 你算了，再找下家
  ~ aware += 3
  -> next_job

=== honest ===
你说打算明年生。面试官笑了："那我们这岗怕是等不起。"
offer黄了。

* 你事后反应过来：这是歧视
  ~ aware += 8
  ~ reported += 1
  -> report
* 你只当自己运气差
  -> ending_lost

=== stand_firm ===
面试官最终没再问，却也没给你offer。你出来查了《妇女权益保障法》：招聘不得限婚育。

* 你写了封举报信
  ~ reported += 1
  ~ pushed += 1
  -> report
* 你发了帖，提醒别的姑娘
  ~ pushed += 1
  ~ aware += 5
  -> warn_online

=== next_job ===
你去了另一家。新面试官又问："有男朋友没？"

* 你直接说：这不在岗位要求里
  ~ courage += 8
  ~ pushed += 1
  -> push_back2
* 你又软答了
  -> ending_motherhood_penalty

=== push_back2 ===
这家的人力资源总监点头："问得好。我们不该问。"
你拿到了offer。

* 你入职后推动了反歧视培训
  ~ aware += 8
  ~ pushed += 1
  -> ending_opener
* 你先安稳干着
  -> ending_opener

=== report ===
你把证据递给劳动监察。几个月后，那家公司被约谈、整改。

* 你看到整改通知，松了口气
  ~ aware += 5
  -> ending_reporter
* 你没拿到赔偿，但够了
  -> ending_reporter

=== warn_online ===
你的帖子被很多姑娘转。有人留言："我也被问过，一直以为正常。"

* 你建了个互助群
  ~ pushed += 1
  ~ aware += 5
  -> ending_reporter

=== ending_lost ===
达成结局：【被问退的人】

你没得到那份工。你以为是自己不够好。
很久后你才懂：不是你不够，是他那道题，本就不该出。

> "打算啥时候生"——这句话，每年刷掉多少个晓雯，没人算过。

- END -
-> DONE

=== ending_motherhood_penalty ===
达成结局：【母职惩罚】

你一路软答，offer是拿了，可你学会了把婚育藏起来。
你常想：凭啥男人的家庭是加分，女人的家庭是减分？

> 母职惩罚不是一顿饭吃完的。是一句句"你打算生吗"里，慢慢咽下去的。

- END -
-> DONE

=== ending_opener ===
达成结局：【把门推开的人】

你没举报，却在新公司立了规矩：面试不问婚育。后来好多姑娘，因为这条规矩，安心说了自己能干活。

> 不是每次都要闹到法庭。有时候，一个敢说"这不该问"的人，就改了一扇门后的空气。

- END -
-> DONE

=== ending_reporter ===
达成结局：【较真的人】

你递的那封信，让一家公司改了招聘表。表上"婚育计划"那一栏，被划掉了。

> 法律写"不得问"。把它从一个词变成划掉的空格的，是一个不肯软答的晓雯。

- END -
-> DONE

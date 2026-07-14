// 女工劳动保护 —— 阿菊和丝厂的那条命
// 小人物在时代的选择：1920年代丝厂女工，为休息与生育争取一点保障

VAR courage = 5
VAR aware = 0
VAR organized = 0
VAR got_rest = 0

-> start

=== start ===
1924年，你叫阿菊，十四岁进上海一家丝厂。机器轰隆，一天站十二个钟头。
你来了月事疼得直不起腰，工头骂："懒骨头，下来就扣钱。"

* 这不对，凭啥女人挨这罪
  ~ aware += 5
  ~ courage += 3
  -> complain
* 忍忍吧，丢了活一家要饿
  ~ aware -= 2
  -> endure

=== complain ===
你跟隔壁车间的阿翠嘀咕。她压低声："听说外面有人在替咱女工说话，提了'女工保护法'十三条。"

* 你俩偷偷传开了
  ~ aware += 5
  ~ organized += 1
  -> spread_word
* 你只自己憋着
  ~ courage -= 2
  -> endure

=== endure ===
你咬牙干了半年。同车间的二姐怀孕了，还被逼着扛丝包，后来小产了。

* 你看着二姐的血，再也忍不住
  ~ courage += 10
  ~ aware += 5
  -> spread_word
* 你怕被开除，没敢出声
  -> ending_worn

=== spread_word ===
你在放工路上，跟相熟的姐妹讲"十三条"：每日工时、休息、不准打骂、产假。
有人怕，有人心动。

* 你凑了七个姐妹，约在弄堂开会
  ~ organized += 1
  ~ courage += 5
  -> hold_meeting
* 你只敢一对一讲
  ~ organized += 1
  -> slow_organize

=== hold_meeting ===
弄堂里，油灯下七张脸。你念那十三条，念到"女工产假"时，有人哭了。
"咱也敢要这个？"

* 敢。咱不比男人少干
  ~ courage += 10
  -> petition
* 先请个休息的假试试
  ~ courage += 3
  -> ask_rest

=== slow_organize ===
你一个一个劝。三个月，攒了二十几个人。人多，胆子也大了。

* 你们正式推举代表去跟厂里谈
  ~ organized += 1
  ~ courage += 8
  -> petition

=== petition ===
你们推了阿翠当代表，去账房要求：月事准假、怀了孕调轻活、每日少站一个钟头。
账房冷笑："罢你们的工？"

* 我们真停了一天
  ~ got_rest += 1
  ~ courage += 10
  -> strike_day
* 我们没敢停，只写了张呈子
  ~ got_rest += 1
  ~ aware += 5
  -> write_petition

=== ask_rest ===
你带头去请月事假。工头瞪你，却没扣钱——因为姐妹们都看着。

* 你趁势联合更多人
  ~ organized += 1
  -> petition

=== strike_day ===
停工那天，机器空转。厂长慌了，怕事情闹大。第三天，贴出告示：准月事假、怀胎六月调轻活。
你赢了第一仗。

* 你接着为产假争
  ~ aware += 8
  -> get_maternity
* 你先知足，帮新人站稳
  -> ending_protector

=== write_petition ===
呈子递上去，厂里没理会。可消息传开，别的厂也知道了"十三条"。

* 你联合别厂再闹
  ~ organized += 1
  ~ courage += 5
  -> strike_day
* 你等着，慢慢来
  -> ending_protector

=== get_maternity ===
几年后，厂里真给了产假。你已成了车间里"懂法"的人，新来的小姑娘都来问你。

* 你一直帮她们
  ~ aware += 8
  -> ending_protector

=== ending_worn ===
达成结局：【被磨损的身体】

二姐倒下了，你还在转。机器不会停，工钱不会多。
你常摸着自己的腰想：要是那年有人替咱说话就好了。

> 在没有"保护法"的年代，女人的身体，是机器最容易换的零件。

- END -
-> DONE

=== ending_protector ===
达成结局：【撑起保护的人】

你没当代表，却成了车间里那个"懂条文"的阿菊。每个新来的女孩，都从你这儿知道——她有权利不站十二个钟头。

> 1924年那十三条，是别人替咱写的。可把它变成真事的，是一个个不肯闭嘴的阿菊。

- END -
-> DONE

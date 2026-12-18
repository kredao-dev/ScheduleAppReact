import type { LessonDTO } from "@/api"
import { AiTag } from "@/components/schedule/aiTag/aiTag"
import styles from "./lesson.module.scss"
import { useClientStore } from "@/store"

export const Lesson = ({ number, time, items }: LessonDTO) => {
    const { setSelectedClient } = useClientStore()

    return (
        <ul className={styles.lesson}>
            {items.flatMap((item, index) => [
                <article key={index} className={styles.lesson__item}>
                    <div className={styles.lesson__header}>
                        <span>{number} пара</span>
                        <time>{time}</time>
                    </div>
                    <h3 className={styles.lesson__title}>{item.title}</h3>
                    <div className={styles.lesson__details}>
                        <div className={styles["lesson__details-group"]}>
                            <span className={styles.lesson__details__primary}>
                                {item.type}
                            </span>
                            {item.location && (
                                <span
                                    className={[
                                        styles.lesson__details__secondary,
                                        item.is_ai
                                            ? styles[
                                                  "lesson__details__secondary_ai"
                                              ]
                                            : "",
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                >
                                    {item.location}
                                    {item.is_ai && <AiTag />}
                                </span>
                            )}
                        </div>
                        <span
                            className={styles.lesson__details__tertiary}
                            onClick={() => {
                                setSelectedClient(item.partner)
                            }}
                        >
                            {item.partner}
                        </span>
                    </div>
                </article>,
                items.length > 1 && index == 0 && (
                    <div
                        key={`sep-${index}`}
                        className={styles.lesson__divider}
                    />
                ),
            ])}
        </ul>
    )
}

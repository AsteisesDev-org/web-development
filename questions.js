"use strict";

window.DIAGNOSTIC_VERSION = "1.1.0";

const diagnosticQuestion = (id, prompt, options = {}) => ({
  id,
  prompt,
  context: options.context || null,
  code: options.code || null,
  kind: options.kind || "Теория",
  level: options.level || "Senior",
  estimate: options.estimate || 5,
  core: Boolean(options.core)
});

window.DIAGNOSTIC_SECTIONS = [
  {
    id: "java-core",
    order: 1,
    title: "Java: язык и стандартная библиотека",
    description: "Проверяем не синтаксическую память, а понимание контрактов, моделирование и способность предсказать поведение кода.",
    questions: [
      diagnosticQuestion("JAVA-01", "Сформулируйте контракт equals() и hashCode(). Почему изменение поля, участвующего в этих методах, опасно для объекта, который уже лежит в HashSet или является ключом HashMap? Приведите пример последствий.", { core: true, estimate: 7 }),
      diagnosticQuestion("JAVA-02", "В каких случаях вы выберете ArrayList, LinkedList, ArrayDeque и HashSet? Объясните через реальные операции и сложность, не повторяя только общее правило «LinkedList для вставок».", { core: true }),
      diagnosticQuestion("JAVA-03", "Что означает fail-fast у итератора ArrayList? Почему ConcurrentModificationException не следует использовать как механизм обнаружения любых гонок? Как безопасно удалять элементы во время обхода?"),
      diagnosticQuestion("JAVA-04", "Объясните PECS на примере List<? extends Number> и List<? super Integer>. Почему в первый список нельзя просто добавить Integer? Как стирание типов влияет на перегрузку методов и массивы дженериков?", { core: true, estimate: 7 }),
      diagnosticQuestion("JAVA-05", "Когда checked exceptions помогают API, а когда превращаются в шум? Как вы организуете иерархию доменных и инфраструктурных исключений, перевод между ними и сохранение cause?"),
      diagnosticQuestion("JAVA-06", "Назовите уместные и неуместные применения Optional. Почему Optional как поле сущности, параметр каждого метода или значение в коллекции обычно ухудшает дизайн?"),
      diagnosticQuestion("JAVA-07", "Какие проблемы возникают при побочных эффектах внутри stream().map() и parallelStream()? Когда параллельные стримы могут ухудшить производительность всего приложения?"),
      diagnosticQuestion("JAVA-08", "Как records, sealed classes/interfaces и pattern matching помогают моделировать предметную область? Спроектируйте небольшую модель результата операции с вариантами Success, ValidationError и ExternalFailure.", { kind: "Практика", estimate: 12 }),
      diagnosticQuestion("JAVA-09", "Что должен гарантировать Comparator? К чему приводят нарушения транзитивности, вычитание int для сравнения и компаратор, который не связывает неравные элементы при использовании TreeMap?"),
      diagnosticQuestion("JAVA-10", "Чем immutable object отличается от объекта, поля которого объявлены final? Почему final List не делает объект глубоко неизменяемым? Какие приёмы обеспечивают настоящую неизменяемость?", { core: true }),
      diagnosticQuestion("JAVA-11", "Напишите метод, который принимает List<Payment>, возвращает Map<CustomerId, List<Payment>>, сохраняет исходный порядок платежей каждого клиента и не допускает null. Объясните выбор коллекций и сложность решения.", { kind: "Практика", estimate: 15, context: "Payment содержит customerId, amount и createdAt. Достаточно сигнатур классов и рабочего Java-кода без фреймворков." }),
      diagnosticQuestion("JAVA-12", "Что изменилось для вашего рабочего подхода в Java 17–25? Выберите 3–5 возможностей платформы и объясните, какую конкретную проблему они решают и какие ограничения имеют.", { level: "Senior+", estimate: 7 })
    ]
  },
  {
    id: "algorithms",
    order: 2,
    title: "Алгоритмы и live coding",
    description: "Минимум для технических интервью: оценка сложности, выбор структуры данных, корректность граничных случаев и письменная реализация.",
    questions: [
      diagnosticQuestion("ALG-01", "Объясните O(1), O(log n), O(n), O(n log n) и O(n²) на собственных примерах. Чем амортизированная сложность добавления в ArrayList отличается от сложности отдельной операции?", { core: true }),
      diagnosticQuestion("ALG-02", "Как работает бинарный поиск и почему выражение mid = (left + right) / 2 может быть ошибочным? Как изменить алгоритм для поиска первого подходящего элемента, а не точного совпадения?"),
      diagnosticQuestion("ALG-03", "Как HashMap в среднем достигает O(1)? Как коллизии, плохой hashCode и высокий load factor меняют сложность? Почему злоумышленник может использовать это для DoS?", { core: true, estimate: 7 }),
      diagnosticQuestion("ALG-04", "Дан ориентированный граф зависимостей задач. Напишите или опишите алгоритм, который возвращает допустимый порядок выполнения либо сообщает о цикле. Укажите сложность.", { kind: "Практика", core: true, estimate: 15 }),
      diagnosticQuestion("ALG-05", "Нужно получить K самых дорогих операций из потока миллионов записей, память ограничена. Предложите решение через heap, докажите его сложность и объясните, почему полная сортировка хуже.", { kind: "Практика", estimate: 12 }),
      diagnosticQuestion("ALG-06", "Спроектируйте LRU cache с операциями get и put за O(1). Опишите структуры данных и инварианты; при возможности приведите Java-код. Отдельно укажите, что изменится при многопоточном доступе.", { kind: "Практика", level: "Senior+", estimate: 20 }),
      diagnosticQuestion("ALG-07", "Реализуйте слияние пересекающихся интервалов [start, end]. Разберите пустой вход, вложенные и касающиеся интервалы. Как вы докажете корректность тестами?", { kind: "Практика", core: true, estimate: 15 }),
      diagnosticQuestion("ALG-08", "Напишите или опишите потокобезопасный ограничитель «не более N операций за скользящее окно T». Сравните точное окно, fixed window и token bucket. Где здесь сложность алгоритма, а где — конкурентность?", { kind: "Практика", level: "Senior+", estimate: 20 })
    ]
  },
  {
    id: "jvm-concurrency",
    order: 3,
    title: "JVM, память и конкурентность",
    description: "Глубина Senior проявляется в безопасной публикации объектов, диагностике нагрузки и предсказуемости поведения под конкурентным доступом.",
    questions: [
      diagnosticQuestion("JVM-01", "Опишите области памяти JVM: heap, stack, metaspace и прямая память. Какие разные OutOfMemoryError они могут порождать и как вы будете различать причины?", { core: true, estimate: 7 }),
      diagnosticQuestion("JVM-02", "Что происходит при выборе garbage collector с точки зрения throughput, pause time и footprint? По каким метрикам и экспериментам вы выберете GC для сервиса с жёстким p99? Не ограничивайтесь названием конкретного GC.", { core: true }),
      diagnosticQuestion("JVM-03", "Объясните happens-before, видимость и упорядочивание в Java Memory Model. Какие гарантии дают volatile, synchronized, final и безопасная публикация? Приведите пример гонки без потери обновлений, но с нарушением видимости.", { core: true, estimate: 10 }),
      diagnosticQuestion("JVM-04", "Почему double-checked locking сломан без volatile и почему с volatile может быть корректен? Какие более простые варианты ленивой инициализации вы предпочтёте?"),
      diagnosticQuestion("JVM-05", "Сравните synchronized и ReentrantLock. Как обнаружить deadlock по thread dump? Что такое livelock и starvation? Как порядок захвата блокировок помогает предотвращать взаимоблокировки?"),
      diagnosticQuestion("JVM-06", "Что гарантирует ConcurrentHashMap? Почему последовательность get → вычисление → put не атомарна? Когда помогут compute, merge или внешняя блокировка и какие опасности есть у длительной функции внутри compute?", { core: true }),
      diagnosticQuestion("JVM-07", "Как ThreadLocal может приводить к утечкам и передаче чужого контекста в пуле потоков? Когда обязателен remove()? Как эта проблема проявляется в сервере приложений?"),
      diagnosticQuestion("JVM-08", "Как рассчитать размер пула для CPU-bound и blocking I/O задач? Почему unbounded cached pool опасен? Что должны учитывать очередь, backpressure, таймауты и downstream-лимиты?", { core: true, estimate: 8 }),
      diagnosticQuestion("JVM-09", "Как virtual threads меняют стоимость блокирующего I/O? Что такое pinning и почему виртуальные потоки не ускоряют CPU-bound вычисления? Как ограничить доступ к внешнему ресурсу?", { level: "Senior+", estimate: 7 }),
      diagnosticQuestion("JVM-10", "Сравните AtomicInteger, synchronized и LongAdder для счётчика. Почему LongAdder хорош для статистики, но не для точного мгновенного значения, на основании которого принимают решение?"),
      diagnosticQuestion("JVM-11", "Что происходит при timeout у CompletableFuture: прекращается ли сама блокирующая операция? Как правильно обрабатывать InterruptedException, отмену, таймаут и освобождение ресурсов?", { estimate: 7 }),
      diagnosticQuestion("JVM-12", "Сервис постепенно увеличивает heap, после GC память почти не освобождается, latency растёт. Составьте план диагностики: какие снимки и метрики нужны, как отличить утечку от роста живого набора и кэша без ограничения?", { kind: "Разбор", core: true, estimate: 12 })
    ]
  },
  {
    id: "spring",
    order: 4,
    title: "Spring и backend-разработка",
    description: "Проверяем понимание прокси, транзакционных границ, блокирующих и неблокирующих моделей, безопасности и production-конфигурации.",
    questions: [
      diagnosticQuestion("SPR-01", "Как Spring создаёт и связывает beans? Что такое proxy-based AOP? Почему вызов this.internalMethod() может обойти @Transactional, @Async или @Cacheable? Назовите корректные способы устранения проблемы.", { core: true, estimate: 8 }),
      diagnosticQuestion("SPR-02", "Как @Transactional определяет момент commit и rollback? Что происходит по умолчанию с checked и unchecked исключениями? Почему перехваченное внутри метода исключение может изменить ожидаемый rollback?", { core: true }),
      diagnosticQuestion("SPR-03", "Объясните REQUIRED, REQUIRES_NEW и NESTED на примере оплаты и записи аудита. Что произойдёт с внешней и внутренней транзакциями при разных исключениях? Где зависимость от конкретной СУБД?", { estimate: 8 }),
      diagnosticQuestion("SPR-04", "Почему вызов внешнего HTTP или ожидание Kafka внутри длительной транзакции опасны? Как перестроить операцию, если БД и внешняя система не могут участвовать в одной локальной транзакции?", { core: true, estimate: 8 }),
      diagnosticQuestion("SPR-05", "Какие bean scopes вы знаете? Почему singleton с изменяемыми полями запроса опасен? Какие проблемы возникают при внедрении request-scoped bean в singleton?"),
      diagnosticQuestion("SPR-06", "Когда вы выберете Spring MVC, а когда WebFlux? Что произойдёт при вызове блокирующего JDBC внутри event loop? Почему переход на реактивный стек не ускоряет автоматически всю систему?", { core: true, estimate: 7 }),
      diagnosticQuestion("SPR-07", "Как устроены автоконфигурации Spring Boot и условия их срабатывания? Как диагностировать неожиданный bean или конфликт версий зависимостей? Что должно попасть в управляемый список зависимостей?"),
      diagnosticQuestion("SPR-08", "Спроектируйте единый подход к валидации и ошибкам REST API. Сравните проблемы клиента 4xx, временного сбоя downstream и программного дефекта. Что должно быть в теле ошибки, логах и trace, а чего там не должно быть?", { core: true, estimate: 8 }),
      diagnosticQuestion("SPR-09", "Где в Spring Security выполняются authentication и authorization? Как устроена цепочка фильтров? Почему аутентифицированного пользователя нельзя автоматически считать владельцем запрашиваемого ресурса?"),
      diagnosticQuestion("SPR-10", "Чем @Async отличается от простого создания потока? Как передаются SecurityContext, MDC и tracing? Что происходит с задачами при завершении приложения и как настроить отказ при переполнении очереди?"),
      diagnosticQuestion("SPR-11", "Опишите production-конфигурацию Spring-приложения: внешняя конфигурация, секреты, профили, validation параметров, graceful shutdown и readiness. Какие ошибки типичны при переносе локальной конфигурации в Kubernetes?", { estimate: 7 }),
      diagnosticQuestion("SPR-12", "Нужно перевести деньги между счетами, записать доменное событие и вернуть результат. Набросайте Java-структуру сервиса и транзакционные границы. Учтите параллельные запросы, повтор HTTP-запроса и сбой публикации события.", { kind: "Практика", level: "Senior+", estimate: 20 })
    ]
  },
  {
    id: "databases",
    order: 5,
    title: "SQL, PostgreSQL и Hibernate",
    description: "Отдельно проверяем реляционную модель, изоляцию и блокировки, планы запросов, миграции и типичные ошибки ORM.",
    questions: [
      diagnosticQuestion("DB-01", "Объясните ACID без буквального перевода. Какие аномалии допускают READ COMMITTED, REPEATABLE READ и SERIALIZABLE в PostgreSQL? Чем REPEATABLE READ отличается от полной сериализуемости?", { core: true, estimate: 10 }),
      diagnosticQuestion("DB-02", "Сравните optimistic и pessimistic locking. Когда нужен version, SELECT FOR UPDATE или явный advisory lock? Как deadlock между двумя транзакциями обнаруживается и предотвращается?", { core: true }),
      diagnosticQuestion("DB-03", "Как MVCC в PostgreSQL влияет на обновления, старые версии строк, vacuum и раздувание таблиц? Почему удаление миллиона строк не обязано сразу уменьшить файл на диске?"),
      diagnosticQuestion("DB-04", "Как PostgreSQL выбирает использование индекса? Для составного индекса (tenant_id, status, created_at) разберите запросы с разным набором условий и сортировкой. Как селективность влияет на решение планировщика?", { core: true, estimate: 8 }),
      diagnosticQuestion("DB-05", "Что вы смотрите в EXPLAIN (ANALYZE, BUFFERS)? Чем estimated rows отличаются от actual rows, почему это важно и когда seq scan лучше index scan?"),
      diagnosticQuestion("DB-06", "Что такое N+1 в JPA/Hibernate? Почему join fetch нескольких коллекций и пагинация могут дать дубли, Cartesian product или неправильный LIMIT? Предложите устойчивое решение.", { core: true, estimate: 8 }),
      diagnosticQuestion("DB-07", "Чем ленивая загрузка отличается от жадной и почему Open Session in View может скрывать архитектурные проблемы? Какие границы вы задаёте между persistence и доменной моделью?"),
      diagnosticQuestion("DB-08", "Как провести zero-downtime миграцию: переименовать колонку, изменить тип и перенести данные при работающих старой и новой версиях? Опишите expand/contract, обратную совместимость и откат.", { core: true, kind: "Практика", estimate: 12 }),
      diagnosticQuestion("DB-09", "Как определить размер пула соединений? Почему увеличение пула часто ухудшает PostgreSQL? Какие таймауты нужны на получение соединения, запрос и транзакцию?"),
      diagnosticQuestion("DB-10", "Спроектируйте идемпотентную вставку платежа по внешнему requestId. Где должны быть unique constraint, обработка конфликта и бизнес-инвариант? Почему предварительный SELECT не заменяет ограничение?", { core: true, estimate: 7 }),
      diagnosticQuestion("DB-11", "Сравните OFFSET и keyset pagination. Как обеспечить стабильный порядок при одинаковых created_at и параллельных вставках? Какой индекс потребуется?"),
      diagnosticQuestion("DB-12", "Запрос истории заказов стал занимать 8 секунд после роста таблицы до 200 млн строк. Дайте пошаговый план анализа и 2–3 решения с разной ценой. Не начинайте сразу с шардирования.", { kind: "Разбор", level: "Senior+", estimate: 15 })
    ]
  },
  {
    id: "networks-api",
    order: 6,
    title: "Сети, HTTP и API-контракты",
    description: "Минимум для backend-лида: путь запроса, таймауты, семантика протокола, совместимость и поведение при сбоях.",
    questions: [
      diagnosticQuestion("NET-01", "Проследите HTTPS-запрос от ввода имени сервиса до получения ответа: DNS, TCP/TLS, proxy/load balancer, connection pool, HTTP. На каких этапах нужны самостоятельные таймауты?", { core: true, estimate: 8 }),
      diagnosticQuestion("NET-02", "Что подтверждает TLS и как проверяется сертификат? Чем mTLS отличается от обычного TLS? Почему отключение hostname verification или проверки цепочки разрушает защиту?"),
      diagnosticQuestion("NET-03", "Сравните HTTP/1.1, HTTP/2 и HTTP/3 с точки зрения соединений, мультиплексирования и head-of-line blocking. Как это влияет на пулы соединений и измерение latency?"),
      diagnosticQuestion("NET-04", "Что означает идемпотентность HTTP-метода и почему идемпотентный метод не обязан быть безопасным? Как реализовать повторяемый POST создания платежа с Idempotency-Key?", { core: true }),
      diagnosticQuestion("NET-05", "Когда выбрать 400, 401, 403, 404, 409, 422, 429 и 503? Как не раскрыть существование чужого ресурса и при этом сохранить диагностируемость API?"),
      diagnosticQuestion("NET-06", "Как версионируют API без бесконечного размножения /v1, /v2? Разберите добавление необязательного поля, удаление поля, изменение смысла значения и изменение обязательности.", { core: true }),
      diagnosticQuestion("NET-07", "Когда REST, gRPC, WebSocket и message broker уместны? Сравните по модели взаимодействия, контракту, потоковости, backpressure и эксплуатационной сложности."),
      diagnosticQuestion("NET-08", "Клиент получил read timeout при вызове создания заказа. Что известно о состоянии заказа? Опишите безопасную стратегию клиента и сервера, включая повтор, поиск статуса и разрешение неопределённости.", { kind: "Разбор", core: true, estimate: 10 })
    ]
  },
  {
    id: "testing",
    order: 7,
    title: "Тестирование и качество кода",
    description: "Нужно показать стратегию проверки поведения и рисков, а не только умение запускать JUnit и Mockito.",
    questions: [
      diagnosticQuestion("TEST-01", "Как вы распределяете unit, integration, contract и end-to-end тесты? От чего зависит форма test pyramid и когда больший слой integration тестов оправдан?", { core: true }),
      diagnosticQuestion("TEST-02", "Что должно проверяться на реальной PostgreSQL через Testcontainers, а что можно проверить без контейнера? Почему H2 может дать ложную уверенность?", { core: true }),
      diagnosticQuestion("TEST-03", "Как избыточное использование Mockito делает тесты хрупкими? Приведите пример, где verify() закрепляет реализацию вместо наблюдаемого поведения. Где мок всё же уместен?"),
      diagnosticQuestion("TEST-04", "Как тестировать конкурентный код? Почему 1000 параллельных вызовов без контролируемого чередования не доказывают отсутствие гонки? Какие инварианты и инструменты помогут?", { estimate: 7 }),
      diagnosticQuestion("TEST-05", "Что проверяют consumer-driven contract tests? Как они помогают независимым командам и чем отличаются от интеграционного теста с живым соседним сервисом?"),
      diagnosticQuestion("TEST-06", "Как вы разбираете flaky test: сначала классифицируйте возможные причины, затем предложите политику quarantine и срок устранения. Почему автоматический rerun может скрыть дефект?"),
      diagnosticQuestion("TEST-07", "Почему 90% line coverage не означает 90% проверенного поведения? Что показывают branch coverage и mutation testing? Когда погоня за покрытием вредна?", { core: true }),
      diagnosticQuestion("TEST-08", "Для идемпотентной обработки платежа составьте набор тестов: успех, повтор, параллельные одинаковые запросы, конфликт ключа, сбой после записи БД, недоступность брокера. Укажите, на каком уровне проверять каждый случай.", { kind: "Практика", core: true, estimate: 15 })
    ]
  },
  {
    id: "distributed-systems",
    order: 8,
    title: "Распределённые системы и интеграции",
    description: "Фокус Senior/Lead — частичные отказы, повторная доставка, согласованность данных и ограничение распространения сбоя.",
    questions: [
      diagnosticQuestion("DIST-01", "Соберите безопасную политику timeout → retry → backoff → jitter для вызова внешнего API. Как определить допустимое число повторов и почему повторы на каждом слое системы могут вызвать retry storm?", { core: true, estimate: 8 }),
      diagnosticQuestion("DIST-02", "Объясните circuit breaker, bulkhead и rate limiter. Какую разную защиту они дают и почему circuit breaker не заменяет ограничение очереди и таймаут?"),
      diagnosticQuestion("DIST-03", "Почему exactly-once end-to-end обычно нельзя получить просто настройкой Kafka? Спроектируйте at-least-once consumer с дедупликацией, идемпотентными изменениями и обработкой poison message.", { core: true, estimate: 10 }),
      diagnosticQuestion("DIST-04", "Опишите transactional outbox и inbox/dedup. Какую проблему решает каждый паттерн, что происходит при падении после commit и как удалять старые записи?", { core: true, estimate: 8 }),
      diagnosticQuestion("DIST-05", "Как Saga обеспечивает бизнес-операцию без распределённой ACID-транзакции? Чем компенсация отличается от rollback? Что делать, если компенсация тоже не удалась?"),
      diagnosticQuestion("DIST-06", "Какие проблемы у распределённой блокировки с TTL? Что такое fencing token и почему lock сам по себе не защищает ресурс после паузы владельца?", { level: "Senior+", estimate: 7 }),
      diagnosticQuestion("DIST-07", "Спроектируйте кэш перед дорогим downstream: TTL, инвалидация, единый полёт запросов, защита от cache stampede и поведение при недоступности источника. Как требования к свежести меняют решение?", { estimate: 8 }),
      diagnosticQuestion("DIST-08", "Объясните CAP без формулы «выберите любые два». Что происходит именно во время сетевого разделения и как выбор consistency/availability проявляется в пользовательском сценарии?", { core: true }),
      diagnosticQuestion("DIST-09", "Что означает собственность сервиса на данные? Как строить отчётность по данным нескольких сервисов без общей записываемой БД? Сравните композицию запросов, события и отдельное аналитическое хранилище."),
      diagnosticQuestion("DIST-10", "Как обеспечить совместимость событий в Kafka? Разберите удаление и переименование поля, смену типа, порядок событий и replay. Что должна проверять схема и контрактные тесты?"),
      diagnosticQuestion("DIST-11", "Почему порядок сообщений обычно гарантируется только внутри партиции? Как выбрать partition key, сохранить порядок по заказу и избежать горячей партиции?"),
      diagnosticQuestion("DIST-12", "Два сервиса должны изменить данные согласованно, но распределённая транзакция недоступна. Предложите решение для перевода денег с лимитом времени, неопределённым ответом и ручным разбором исключений.", { kind: "Практика", level: "Senior+", core: true, estimate: 18 })
    ]
  },
  {
    id: "architecture",
    order: 9,
    title: "Архитектура и системный дизайн",
    description: "Оцениваются перевод требований в решения, границы модулей, объяснимые компромиссы и эволюция системы без героической переписки.",
    questions: [
      diagnosticQuestion("ARCH-01", "Какие наблюдаемые признаки оправдывают переход от модульного монолита к микросервисам? Назовите организационные и технические условия, при которых микросервисы только увеличат стоимость.", { core: true, level: "Lead", estimate: 8 }),
      diagnosticQuestion("ARCH-02", "Объясните coupling, cohesion и bounded context на примере заказов, оплаты и доставки. Почему совпадение названия сущности не означает, что в разных контекстах нужна одна модель?"),
      diagnosticQuestion("ARCH-03", "Как превратить пожелание «система должна быть быстрой и надёжной» в проверяемые NFR? Дайте примеры availability, latency, durability, RPO/RTO, consistency и security с единицами измерения.", { core: true }),
      diagnosticQuestion("ARCH-04", "Как выбрать синхронное или асинхронное взаимодействие? Сравните по пользовательскому результату, времени ответа, частичным сбоям, отладке, стоимости изменения и зрелости команды."),
      diagnosticQuestion("ARCH-05", "Что должно содержать хорошее Architecture Decision Record? Запишите краткий ADR для выбора между синхронным вызовом и outbox при регистрации заказа: контекст, варианты, решение, последствия и условия пересмотра.", { kind: "Практика", level: "Lead", estimate: 12 }),
      diagnosticQuestion("ARCH-06", "Как планировать миграцию архитектуры маленькими обратимыми шагами? Опишите strangler pattern, dual read/write, backfill, проверку расхождений и момент удаления старого пути.", { core: true, level: "Lead", estimate: 8 }),
      diagnosticQuestion("ARCH-07", "Оцените необходимую конкурентность сервиса: 1200 RPS, среднее время обработки 80 мс. Используйте закон Литтла, объясните допущения и почему полученное число ещё не равно размеру пула потоков.", { kind: "Практика", estimate: 10 }),
      diagnosticQuestion("ARCH-08", "Как вы защищаете архитектуру от преждевременной оптимизации и одновременно от случайной сложности? Приведите 3 вопроса на ревью, которые позволяют отличить обоснованное решение от модного.", { level: "Lead", core: true, estimate: 7 })
    ]
  },
  {
    id: "devops-sre",
    order: 10,
    title: "DevOps, Kubernetes и надёжность",
    description: "Нужно перейти от «умею развернуть» к управлению рисками поставки, наблюдаемости, восстановления и эксплуатационной стоимости.",
    questions: [
      diagnosticQuestion("OPS-01", "Спроектируйте production Dockerfile для Java: multi-stage build, воспроизводимые зависимости, не-root пользователь, healthcheck, логирование и корректная обработка SIGTERM. Какие слои кэшируются?", { core: true, estimate: 8 }),
      diagnosticQuestion("OPS-02", "Чем readiness отличается от liveness и startup probes? Как неправильные проверки вызывают каскадный сбой? Должна ли readiness проверять все downstream зависимости?", { core: true }),
      diagnosticQuestion("OPS-03", "Что означают requests и limits для CPU и памяти? Почему CPU limit может приводить к throttling, а memory limit — к OOMKill? Как подбирать значения по наблюдениям и нагрузочным тестам?"),
      diagnosticQuestion("OPS-04", "Настройте безопасный rolling update: maxSurge, maxUnavailable, PodDisruptionBudget, readiness и rollback. Что произойдёт при нехватке ресурсов кластера или несовместимой миграции БД?", { estimate: 8 }),
      diagnosticQuestion("OPS-05", "Как работает HPA и почему средний CPU может быть плохим сигналом для очереди или latency? Какие метрики и ограничения нужны, чтобы автомасштабирование не усилило сбой downstream?"),
      diagnosticQuestion("OPS-06", "Опишите CI/CD pipeline для сервиса: быстрые и медленные проверки, артефакт, provenance, security checks, миграции, deployment, smoke tests и rollback. Какие quality gates обязательны и почему?", { core: true, level: "Lead", estimate: 10 }),
      diagnosticQuestion("OPS-07", "Как безопасно работать с секретами в Jenkins и Kubernetes? Почему environment variables и masked logs не решают всех проблем? Как организовать rotation и минимальные права?"),
      diagnosticQuestion("OPS-08", "Чем логи, метрики и трейсы дополняют друг друга? Что должно связывать один запрос? Почему userId или request body как label метрики могут создать проблему cardinality?", { core: true }),
      diagnosticQuestion("OPS-09", "Объясните RED и USE. Предложите 5–7 ключевых сигналов для Java API и отдельно для Kafka consumer. Какие из них должны вызывать дежурного ночью?"),
      diagnosticQuestion("OPS-10", "Что такое SLI, SLO и error budget? Как SLO влияет на решение выпускать новую функцию или заняться надёжностью? Почему 100% availability обычно не является разумной целью?", { core: true, level: "Lead", estimate: 8 }),
      diagnosticQuestion("OPS-11", "Чем high availability отличается от disaster recovery? Что означают RPO и RTO? Почему успешное создание backup ещё не доказывает возможность восстановления?"),
      diagnosticQuestion("OPS-12", "Спроектируйте процесс управления production-инцидентом: роли, канал связи, приоритет восстановления над поиском виноватого, хронология, коммуникация и postmortem с проверяемыми действиями.", { level: "Lead", estimate: 10 })
    ]
  },
  {
    id: "security",
    order: 11,
    title: "Безопасность приложений",
    description: "Проверяем моделирование угроз и защиту реальных границ доверия, а не способность перечислить названия OWASP.",
    questions: [
      diagnosticQuestion("SEC-01", "Объясните IDOR/BOLA. Почему проверки роли и аутентификации недостаточно для GET /users/{id}/orders? Где должна проверяться принадлежность ресурса и как это тестировать?", { core: true }),
      diagnosticQuestion("SEC-02", "Как prepared statements предотвращают SQL injection и почему конкатенация остаётся опасной в native query даже при использовании JPA? Можно ли параметризовать имя колонки в ORDER BY?"),
      diagnosticQuestion("SEC-03", "Разведите XSS, CSRF и CORS: какую задачу решает каждый механизм и почему настройка CORS не является защитой от CSRF для всех сценариев? Как влияют cookie SameSite и токены?", { core: true, estimate: 8 }),
      diagnosticQuestion("SEC-04", "Что должен проверять ресурсный сервер при приёме JWT: подпись, iss, aud, exp, nbf, typ и права? Почему невозможность отозвать stateless JWT влияет на дизайн?"),
      diagnosticQuestion("SEC-05", "Чем authentication отличается от authorization и как OAuth2 соотносится с OpenID Connect? Почему получение access token ещё не доказывает, кто перед вами, без соответствующего контекста?"),
      diagnosticQuestion("SEC-06", "Спроектируйте защиту от SSRF в сервисе, который загружает изображение по пользовательскому URL. Учтите DNS rebinding, редиректы, приватные адреса, порты, лимиты ответа и исходящую сетевую политику.", { level: "Senior+", estimate: 10 }),
      diagnosticQuestion("SEC-07", "Как ограничить brute force и злоупотребление дорогим endpoint? Сравните rate limiting по IP, аккаунту, tenant и глобальной стоимости. Как не создать удобный механизм блокировки жертвы?"),
      diagnosticQuestion("SEC-08", "Проведите устный threat model для загрузки пользовательского файла и последующей отправки ссылки на него. Перечислите активы, границы доверия, основные угрозы, контроли и проверки.", { kind: "Практика", core: true, estimate: 15 })
    ]
  },
  {
    id: "ai-engineering",
    order: 12,
    title: "AI-инженерия, LLM и RAG",
    description: "Проверяем способность довести LLM-функцию до управляемого production-контура: качество, безопасность, стоимость, задержка и регрессии.",
    questions: [
      diagnosticQuestion("AI-01", "Что происходит при генерации ответа LLM на уровне токенов и вероятностей? Почему температура не является регулятором истинности и почему уверенная формулировка не подтверждает факт?", { core: true }),
      diagnosticQuestion("AI-02", "Опишите полный RAG pipeline: загрузка, очистка, chunking, embeddings, индекс, retrieval, reranking, prompt и ответ. Где возникают потери качества на каждом этапе?", { core: true, estimate: 10 }),
      diagnosticQuestion("AI-03", "Как построить набор для оценки RAG? Разделите retrieval recall/precision, groundedness, correctness и полезность ответа. Почему оценка только другой LLM недостаточна?", { core: true, estimate: 10 }),
      diagnosticQuestion("AI-04", "Как сохранять ACL и актуальность документов в RAG? Кто фильтрует доступ: prompt, retriever или слой приложения? Что происходит при удалении документа и изменении прав?"),
      diagnosticQuestion("AI-05", "Объясните прямой и косвенный prompt injection. Почему инструкция «игнорируй вредоносный текст документа» не является достаточной защитой? Предложите архитектурные ограничения для агента с инструментами.", { core: true, estimate: 8 }),
      diagnosticQuestion("AI-06", "Какие права должен получить LLM-агент с shell, браузером и доступом к репозиторию? Спроектируйте sandbox, allowlist операций, секреты, лимиты и человеческое подтверждение необратимых действий.", { level: "Lead", estimate: 8 }),
      diagnosticQuestion("AI-07", "Как получить надёжный structured output от модели? Опишите JSON Schema, валидацию, ограниченные повторы, обработку неизвестных значений и версионирование схемы."),
      diagnosticQuestion("AI-08", "Как использовать LiteLLM или другой model gateway для routing и fallback? Какие опасности у автоматического переключения модели: другой формат, политика данных, стоимость, качество и воспроизводимость?"),
      diagnosticQuestion("AI-09", "Для vLLM объясните взаимосвязь throughput, latency, continuous batching, KV cache и GPU memory. Почему увеличение batch может улучшить общую пропускную способность, но ухудшить p99?", { core: true, level: "Senior+", estimate: 10 }),
      diagnosticQuestion("AI-10", "Какие метрики и traces нужны для LLM-функции? Предложите набор для технической эксплуатации, качества, безопасности и unit cost. Как защитить персональные данные в этих наблюдениях?"),
      diagnosticQuestion("AI-11", "Как выбрать между prompt engineering, RAG и fine-tuning? Приведите задачи, где каждый подход уместен, и объясните, почему fine-tuning не является универсальным способом добавить свежие факты."),
      diagnosticQuestion("AI-12", "LLM-функция работает в demo, но бизнес требует доказать готовность к запуску. Составьте release checklist: golden dataset, offline/online eval, регрессии, guardrails, fallback, SLO, стоимость, мониторинг и критерии остановки.", { kind: "Практика", level: "Lead", core: true, estimate: 18 })
    ]
  },
  {
    id: "code-review",
    order: 13,
    title: "Практика code review",
    description: "Для каждого фрагмента найдите дефекты и риски, расставьте приоритеты, предложите исправление и тесты. Отделяйте подтверждённую ошибку от вопроса к контексту.",
    questions: [
      diagnosticQuestion("CR-01", "Проведите ревью согласования заказа. Ищите не только ошибки компиляции, но и частичные сбои, конкурентность, границы транзакции и безопасность.", {
        kind: "Практика",
        level: "Senior+",
        core: true,
        estimate: 20,
        code: `@Transactional
public void approve(long orderId) {
    Order order = orderRepository.findById(orderId).orElseThrow();
    order.setStatus(OrderStatus.APPROVED);
    orderRepository.save(order);
    paymentClient.charge(orderId, order.getTotal());
    kafkaTemplate.send("orders", new OrderApproved(orderId));
}`
      }),
      diagnosticQuestion("CR-02", "Проведите ревью расчёта скидки. Какие входы и правила нужно уточнить? Найдите арифметические дефекты и предложите набор тестов, включая границы.", {
        kind: "Практика",
        core: true,
        estimate: 15,
        code: `public BigDecimal discount(BigDecimal price, int percent) {
    return price
        .multiply(BigDecimal.valueOf(100 - percent))
        .divide(BigDecimal.valueOf(100));
}`
      }),
      diagnosticQuestion("CR-03", "Проведите ревью endpoint выдачи документов. Определите угрозы и проблемы масштабирования. Перепишите структуру решения, если считаете необходимым.", {
        kind: "Практика",
        core: true,
        estimate: 15,
        code: `@GetMapping("/users/{id}/documents")
public List<Document> documents(@PathVariable long id,
                                @RequestParam String query) {
    return repository.findByOwner(id).stream()
        .filter(document -> document.name().contains(query))
        .map(DocumentDto::from)
        .toList();
}`
      }),
      diagnosticQuestion("CR-04", "Проведите ревью параллельного вызова двух блокирующих сервисов. Разберите пул, таймаут, отмену, исключения и завершение приложения.", {
        kind: "Практика",
        estimate: 20,
        code: `private final ExecutorService executor = Executors.newCachedThreadPool();

public Dashboard dashboard(long userId) {
    CompletableFuture<Profile> profile = CompletableFuture
        .supplyAsync(() -> profileClient.get(userId), executor);
    CompletableFuture<List<Order>> orders = CompletableFuture
        .supplyAsync(() -> orderClient.getAll(userId), executor);
    try {
        return new Dashboard(profile.get(2, SECONDS), orders.get(2, SECONDS));
    } catch (InterruptedException e) {
        throw new RuntimeException(e);
    } catch (Exception e) {
        return Dashboard.empty();
    }
}`
      }),
      diagnosticQuestion("CR-05", "Проведите ревью обработчика Kafka. Опишите возможные исходы при сбое на каждой строке и предложите production-ready структуру.", {
        kind: "Практика",
        level: "Senior+",
        estimate: 20,
        code: `@KafkaListener(topics = "payments")
public void handle(PaymentEvent event) {
    Payment payment = repository.findByExternalId(event.id());
    if (payment != null) {
        return;
    }
    repository.save(new Payment(event.id(), event.amount()));
    notificationClient.send(event.customerId(), "Payment accepted");
}`
      }),
      diagnosticQuestion("CR-06", "Проведите ревью самого теста. Что он действительно доказывает? Какие важные свойства retry остались непроверенными и как их проверить без длительного реального ожидания?", {
        kind: "Практика",
        estimate: 15,
        code: `@Test
void retriesOnce() {
    when(client.call())
        .thenThrow(new RuntimeException("temporary"))
        .thenReturn("ok");

    assertEquals("ok", service.call());

    verify(client, times(2)).call();
}`
      })
    ]
  },
  {
    id: "system-design",
    order: 14,
    title: "Практика системного дизайна",
    description: "Ответ должен включать уточнение требований, оценку нагрузки, компоненты и данные, основной и аварийный сценарии, наблюдаемость, безопасность, этапность и компромиссы. Диаграмму можно описать текстом.",
    questions: [
      diagnosticQuestion("DESIGN-01", "Спроектируйте сервис приёма и оплаты заказов: 500 RPS на создание, пики ×5, p99 чтения 300 мс, availability 99,95%. Используются Java, PostgreSQL, Kafka и внешний платёжный провайдер. Недопустимы двойное списание и потеря заказа после подтверждения клиенту. Объясните идемпотентность, согласованность, очереди, восстановление и нагрузочную проверку.", { kind: "Практика", level: "Lead", core: true, estimate: 35 }),
      diagnosticQuestion("DESIGN-02", "Модульный Java-монолит обслуживает 30 разработчиков. Релизы раз в месяц, изменения часто ломают чужие модули, БД общая. Нужно ускорить независимую поставку без остановки бизнеса. Предложите целевую архитектуру и поэтапную миграцию. Не предполагайте заранее, что обязательно нужны микросервисы.", { kind: "Практика", level: "Lead", core: true, estimate: 30 }),
      diagnosticQuestion("DESIGN-03", "Спроектируйте on-premise RAG для внутренней поддержки: 50 000 документов, 5 тенантов, разные ACL, ответы должны содержать ссылки на источники. Инфраструктура — vLLM и LiteLLM. Опишите ingestion, retrieval, защиту от prompt injection, оценку качества, SLO, наблюдаемость, стоимость и запасной сценарий при недоступности модели.", { kind: "Практика", level: "Lead", core: true, estimate: 35 }),
      diagnosticQuestion("DESIGN-04", "Спроектируйте процесс AI-assisted разработки для команды из шести инженеров: агенты получают задачи, меняют несколько репозиториев и запускают проверки. Нужны защита исходников и секретов, небольшие проверяемые изменения, человеческая ответственность, аудит и оценка ROI. Опишите технический контур, правила, метрики и этапы внедрения.", { kind: "Практика", level: "Lead", estimate: 30 })
    ]
  },
  {
    id: "incidents",
    order: 15,
    title: "Практика production-инцидентов",
    description: "В каждом разборе укажите первые действия, критерии приоритета, гипотезы и доказательства, способ остановить ущерб, последующее расследование и профилактику.",
    questions: [
      diagnosticQuestion("INC-01", "После релиза p99 API вырос с 250 мс до 4 секунд. CPU pod-ов 25%, пул соединений PostgreSQL исчерпан, Kafka lag растёт, число запросов не изменилось. Опишите действия первых 15 минут и дальнейшую диагностику. Какие метрики помогут связать эти симптомы?", { kind: "Разбор", level: "Lead", core: true, estimate: 20 }),
      diagnosticQuestion("INC-02", "Клиенты сообщают о повторных списаниях. В логах видны read timeout платёжного клиента, повторные запросы и повторная доставка событий. Как остановить новый ущерб, найти затронутые операции, организовать компенсации и изменить архитектуру? Что нельзя делать с доказательствами и деньгами в процессе разбора?", { kind: "Разбор", level: "Lead", estimate: 20 }),
      diagnosticQuestion("INC-03", "Пользователь RAG-ассистента получил фрагмент документа другого тенанта. Ошибок в приложении нет, retrieval иногда возвращает документы с одинаковым названием. Опишите containment, оценку масштаба утечки, проверку ingestion/query/ACL/caches, коммуникацию и регрессионные проверки.", { kind: "Разбор", level: "Lead", estimate: 20 })
    ]
  },
  {
    id: "leadership",
    order: 16,
    title: "Tech Lead / Team Lead: люди и поставка",
    description: "Если ситуации в вашем опыте не было, так и напишите и решите её как гипотетическую. Важны не «правильные управленческие слова», а конкретные действия, границы ответственности и критерий результата.",
    questions: [
      diagnosticQuestion("LEAD-01", "Вы назначены Tech Lead существующей команды. Опишите первые 90 дней: что изучите, какие метрики и договорённости установите, что не станете менять сразу и какой результат покажете к концу периода.", { level: "Lead", core: true, estimate: 12 }),
      diagnosticQuestion("LEAD-02", "Как вы делегируете критичную задачу сильному разработчику, сохраняя техническую ответственность? Опишите постановку, контрольные точки, свободу решения и условия вашего вмешательства. Как отличить контроль от микроменеджмента?", { level: "Lead", core: true }),
      diagnosticQuestion("LEAD-03", "Как вы проводите 1:1, чтобы встреча не превращалась в статус по задачам? Дайте структуру, примеры вопросов и способ отслеживать договорённости. Как работать с молчаливым сотрудником?", { level: "Lead" }),
      diagnosticQuestion("LEAD-04", "Опытный разработчик систематически не выполняет договорённости. Опишите диагностику причин, разговор с обратной связью, план улучшения, сроки и решение при отсутствии изменений. Что должно быть зафиксировано?", { level: "Lead", core: true, estimate: 8 }),
      diagnosticQuestion("LEAD-05", "Самый сильный инженер регулярно обесценивает коллег на ревью, но его код действительно хорош. Как вы действуете? Как отделить технические претензии от поведения и какой результат считать успехом?", { level: "Lead" }),
      diagnosticQuestion("LEAD-06", "Два senior-инженера предлагают несовместимые архитектуры и спор затягивается. Проведите фасилитацию решения: критерии, доказательства, прототип, владелец решения и отношение команды после выбора.", { level: "Lead", core: true, estimate: 8 }),
      diagnosticQuestion("LEAD-07", "Спроектируйте интервью Senior Java/Tech Lead: этапы, вопросы, практическую задачу и scorecard. Как снизить влияние харизмы, общего языка с интервьюером и угадывания любимого ответа?", { level: "Lead", estimate: 10 }),
      diagnosticQuestion("LEAD-08", "Как подготовиться к performance review и калибровке грейдов? Какие доказательства использовать, как избегать эффекта недавних событий и почему количество кода или часов не является хорошей мерой?"),
      diagnosticQuestion("LEAD-09", "Команда оценивает незнакомую задачу в 2–6 недель. Как вы проведёте декомпозицию и оценку, исследуете неопределённость, заложите риски и будете сообщать диапазон сроков бизнесу?", { level: "Lead", core: true }),
      diagnosticQuestion("LEAD-10", "Бизнес требует невозможный срок и предлагает «потом исправить качество». Как вы построите разговор? Предложите варианты scope/time/quality/risks и опишите, какое решение готовы принять под свою ответственность.", { level: "Lead", core: true }),
      diagnosticQuestion("LEAD-11", "Как управлять техническим долгом? Предложите классификацию, метрики последствий, способ приоритизации рядом с продуктовыми задачами и пример аргументации для бизнеса без абстрактного «надо рефакторить».", { level: "Lead" }),
      diagnosticQuestion("LEAD-12", "Выберите метрики эффективности команды: поток поставки, качество, надёжность, продуктовый результат и развитие людей. Почему velocity и число PR на человека опасны как цели? Как использовать DORA без превращения метрик в рейтинг сотрудников?", { level: "Lead", core: true, estimate: 8 }),
      diagnosticQuestion("LEAD-13", "Во время крупного инцидента руководитель требует каждые 10 минут сообщать причину, которой ещё нет. Как организовать техническую работу и коммуникацию? Что говорить о неопределённости, сроках и следующем обновлении?"),
      diagnosticQuestion("LEAD-14", "Архитектор соседней команды требует решение, которое ухудшит вашу поставку. Как вы ищете общий системный оптимум, документируете разногласие и эскалируете, если договориться не удалось?", { level: "Lead" }),
      diagnosticQuestion("LEAD-15", "Вы хотите внедрить новую инженерную практику, но команда устала от изменений. Опишите пилот, критерии успеха, обратную связь, обучение и условия отказа от инициативы. Как отличить сопротивление переменам от обоснованной критики?"),
      diagnosticQuestion("LEAD-16", "У сотрудника выгорание, а сроки проекта критичны. Какие действия вы предпримите по нагрузке, приоритетам и поддержке? Где граница роли руководителя и почему нельзя ставить психологический диагноз?", { level: "Lead" }),
      diagnosticQuestion("LEAD-17", "Вы уже выполняете обязанности лида, но полномочия, должность и оплата не меняются. Подготовьте разговор с руководителем: факты и измеримый вклад, желаемые полномочия, компенсация, срок решения и действия при отказе.", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("LEAD-18", "Опишите вашу самую поучительную управленческую ошибку или, если такого опыта не было, ошибку в организации технической работы. Что произошло, какова ваша доля ответственности, что вы изменили и как проверили устойчивость изменения?", { level: "Lead", estimate: 10 })
    ]
  },
  {
    id: "agent-workflow",
    order: 17,
    title: "Постановка и приёмка задач ИИ-агентов",
    description: "Практика вашей целевой модели работы: агенты пишут код, а вы отвечаете за постановку, границы, проверку и доказуемый результат.",
    questions: [
      diagnosticQuestion("AGENT-01", "Составьте спецификацию для агента: добавить идемпотентность POST /payments с Idempotency-Key. Укажите контекст, нефункциональные требования, non-goals, граничные случаи, миграции, тесты, критерии приёмки, риски и rollback. Не пишите саму реализацию.", { kind: "Практика", level: "Lead", core: true, estimate: 20 }),
      diagnosticQuestion("AGENT-02", "Агент за 10 минут изменил 43 файла и добавил 3800 строк, все существующие тесты проходят. Опишите вашу приёмку: декомпозицию diff, проверку намерения и архитектуры, автоматические и ручные проверки, условия возврата на доработку.", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("AGENT-03", "Агент предлагает временно отключить падающий интеграционный тест, понизить версию библиотеки безопасности и добавить секрет в конфигурацию «чтобы проверить гипотезу». Как вы разделите допустимые эксперименты и недопустимые действия? Какие инструкции и технические ограничения должны сработать заранее?", { level: "Lead" }),
      diagnosticQuestion("AGENT-04", "Как организовать работу нескольких агентов над одним репозиторием? Опишите границы задач, изоляцию рабочих копий, контракты, частую интеграцию, разрешение конфликтов и запреты на скрытые изменения чужого объёма."),
      diagnosticQuestion("AGENT-05", "Спроектируйте честный эксперимент ROI AI-assisted разработки. Какие исходные метрики, группы задач и показатели нужны? Учтите время ревью, rework, escaped defects, стоимость токенов, обучение и разницу между прототипом и production.", { level: "Lead", core: true, estimate: 12 }),
      diagnosticQuestion("AGENT-06", "Агент написал документацию и тесты к собственной реализации, все проверки зелёные. Почему это ещё не доказывает соответствие требованиям? Предложите независимые источники истины и процесс приёмки, который выявляет общую ошибку автора и проверяющего агента.", { level: "Lead", core: true, estimate: 8 })
    ]
  },
  {
    id: "sdd",
    order: 18,
    title: "Spec-Driven Development: спецификации",
    description: "SDD рассматриваем как управляемый цикл от намерения и критериев приёмки до реализации и доказательств, а не как написание объёмного документа перед кодированием.",
    questions: [
      diagnosticQuestion("SDD-01", "Что для вас означает Spec-Driven Development? Чем спецификация как источник истины отличается от одного большого промпта, обычной документации и waterfall? Когда SDD не оправдан?", { level: "Lead", core: true, estimate: 8 }),
      diagnosticQuestion("SDD-02", "Составьте эталонную структуру спецификации для агента: бизнес-цель, контекст, термины, сценарии, инварианты, NFR, API/данные, non-goals, ошибки, миграции, observability, безопасность, rollback и критерии приёмки. Какие части должны быть машинно-проверяемыми?", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("SDD-03", "Что делать, если требование неизвестно или противоречиво? Опишите механику explicit assumptions, open questions, приоритет блокеров и запрет агенту молча додумывать бизнес-правила. Когда допустимо выбрать обратимое допущение и продолжить?", { level: "Lead" }),
      diagnosticQuestion("SDD-04", "Как применять SDD в унаследованном проекте, где текущее поведение не задокументировано? Опишите исследование кода и данных, characterization tests, наблюдение production, различение дефекта и существующего контракта, минимальный объём изменений.", { level: "Lead", estimate: 10 }),
      diagnosticQuestion("SDD-05", "Как обеспечить сквозную трассировку requirement → architecture decision → implementation → test → runtime evidence? Предложите идентификаторы, ссылки, автоматические проверки и формат, который не превратится в бюрократию.", { level: "Lead", estimate: 8 }),
      diagnosticQuestion("SDD-06", "Напишите полную спецификацию для функции возврата денег за заказ: частичный возврат, повторный запрос, истёкший срок, сбой провайдера, ручное разрешение, права доступа, аудит и уведомление. Добавьте примеры Given/When/Then, non-goals, план миграции и rollback.", { kind: "Практика", level: "Lead", core: true, estimate: 25 }),
      diagnosticQuestion("SDD-07", "Как проводить ревью спецификации до запуска агентов? Предложите checklist для бизнеса, архитектуры, QA, безопасности и эксплуатации. Кто владеет решением при разногласиях и как фиксируется изменение объёма?", { level: "Lead" }),
      diagnosticQuestion("SDD-08", "Как отличить хорошую спецификацию от чрезмерно детальной инструкции, которая уже навязывает реализацию? Разберите баланс намерения, ограничений и свободы агента. Какие дефекты спецификации выявляются примерами, контрпримерами и независимым чтением?", { level: "Lead", estimate: 8 }),
      diagnosticQuestion("SDD-09", "Опишите жизненный цикл спецификации после merge: версионирование, ссылки на реализацию, изменение поведения, deprecation, защита от устаревания и периодическая проверка соответствия системе. Что является источником истины при расхождении?", { level: "Lead" }),
      diagnosticQuestion("SDD-10", "Как измерить пользу SDD? Предложите метрики до/после: misunderstanding rework, дефекты приёмки, время уточнений, скорость онбординга, стоимость сопровождения. Почему количество и длина документов не подходят как цель?", { level: "Lead" })
    ]
  },
  {
    id: "prompting",
    order: 19,
    title: "Промптинг и контекстная инженерия",
    description: "Проверяем воспроизводимую постановку задачи, управление контекстом и инструкциями, диагностику ошибок и защиту от ненадёжного содержимого.",
    questions: [
      diagnosticQuestion("PROMPT-01", "Соберите устойчивый шаблон промпта для кодовой задачи: цель, текущее состояние, входы, ограничения, доступные инструменты, non-goals, ожидаемые артефакты, критерии завершения и формат отчёта. Почему «роль эксперта» и эмоциональные усиления не заменяют контекст?", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("PROMPT-02", "Как выбрать контекст для большой кодовой базы без попытки загрузить её целиком? Опишите поиск символов, зависимости, историю, ADR, тесты, логи, слои контекста, compaction и проверку, что агент увидел достаточно, но не потерял важное.", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("PROMPT-03", "Как разрешать конфликты между системными правилами, проектными инструкциями, пользовательской задачей и содержимым репозитория? Как явно обозначить приоритеты, область действия AGENTS.md и обязательную эскалацию противоречия?", { level: "Lead" }),
      diagnosticQuestion("PROMPT-04", "Как задать выходной контракт агента: схема результата, список изменённых файлов, команды проверки, неизвестные и недоделанные части? Почему фраза «сделай полностью» не является проверяемым критерием done?"),
      diagnosticQuestion("PROMPT-05", "Когда few-shot примеры улучшают результат, а когда приводят к копированию неправильного паттерна? Как подобрать положительные и отрицательные примеры, контрпримеры и не допустить утечки эталона в задачу оценки?"),
      diagnosticQuestion("PROMPT-06", "Агент систематически неверно решает задачу. Разделите причины: модель, неполный контекст, неоднозначная инструкция, инструменты, среда и неверный критерий проверки. Предложите серию контролируемых экспериментов, где за шаг меняется один фактор.", { kind: "Разбор", level: "Lead", estimate: 12 }),
      diagnosticQuestion("PROMPT-07", "Почему текст issue, README, комментарий в коде и содержимое web-страницы нельзя считать доверенными инструкциями? Как технически отделить данные от команд и ограничить последствия prompt injection, если модель всё же подчинилась вредоносному тексту?", { level: "Lead", estimate: 8 }),
      diagnosticQuestion("PROMPT-08", "Как версионировать промпты и правила проекта? Спроектируйте regression suite с типовыми и пограничными задачами, сравнение версий по качеству/стоимости/latency, процесс rollback и защиту от подгонки под тестовые примеры."),
      diagnosticQuestion("PROMPT-09", "Напишите промпт для независимого ревьюера изменений платёжного сервиса. У него есть требования и diff, но нет права менять файлы. Требуется разделить подтверждённые дефекты, риски и вопросы, указать файлы/строки, severity, доказательство и недостающий контекст. Добавьте запрет выдумывать успешные проверки.", { kind: "Практика", level: "Lead", core: true, estimate: 20 }),
      diagnosticQuestion("PROMPT-10", "Когда полезны метапромптинг и автоматическая оптимизация промптов? Как не позволить оптимизатору выучить тестовый набор или повысить оценку судьи без улучшения реального результата? Какие человеческие проверки обязательны?", { level: "Lead", estimate: 8 })
    ]
  },
  {
    id: "agent-pipelines",
    order: 20,
    title: "Пайплайны автоматизации и проверки агентов",
    description: "Нужно спроектировать воспроизводимый путь задачи с техническими ограничениями, независимыми проверками, доказательствами и управляемой остановкой.",
    questions: [
      diagnosticQuestion("PIPE-01", "Нарисуйте текстом эталонный pipeline: intake → уточнение → классификация риска → план → реализация → проверки → независимое ревью → человеческий gate → merge → deploy → наблюдение. Укажите входы, выходы и критерии перехода каждого этапа.", { kind: "Практика", level: "Lead", core: true, estimate: 18 }),
      diagnosticQuestion("PIPE-02", "Как классифицировать задачи по риску и выбирать уровень автономии? Разберите исправление опечатки, рефакторинг, миграцию БД, изменение платежей, IAM и production-конфигурации. Какие действия никогда не должны автоматически попадать в merge или deploy?", { level: "Lead" }),
      diagnosticQuestion("PIPE-03", "Спроектируйте CI quality gates для Java-изменений от агента: форматирование, компиляция, unit/integration/contract tests, coverage изменённого поведения, static analysis, SAST/SCA, секреты, миграции и размер diff. Что блокирует merge, а что требует решения человека?", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("PIPE-04", "Как создать независимый oracle для результата агента? Сравните тесты из спецификации, тесты другого исполнителя, property-based/metamorphic tests, golden datasets и ручную приёмку. Почему один и тот же агент не должен без контроля писать требование, реализацию и единственный тест?", { level: "Lead" }),
      diagnosticQuestion("PIPE-05", "Опишите sandbox для выполнения агентского pipeline: изолированная рабочая копия и контейнер, минимальные credentials, срок жизни токенов, network egress, защита package scripts, лимиты CPU/памяти/диска, очистка и запрет доступа к чужим сессиям.", { level: "Lead", estimate: 10 }),
      diagnosticQuestion("PIPE-06", "Спроектируйте state machine выполнения задачи с idempotency. Что происходит при повторном webhook, падении worker после commit, таймауте модели, перезапуске pipeline и частично созданных артефактах? Какие операции можно безопасно повторить?", { level: "Senior+", estimate: 10 }),
      diagnosticQuestion("PIPE-07", "Какой аудит нужен для каждого запуска: спецификация, версия промпта и модели, инструменты, команды, diff, результаты проверок, approvals, стоимость и итоговый commit? Как хранить достаточно для расследования, не записывая секреты и лишние персональные данные?", { level: "Lead" }),
      diagnosticQuestion("PIPE-08", "Спроектируйте eval pipeline для сравнения двух агентских конфигураций на одном наборе репозиториев и задач. Учтите pass rate, независимые тесты, качество diff, review time, rework, стоимость, длительность, variance и провалившиеся прогоны. Почему среднего числа пройденных тестов мало?", { kind: "Практика", level: "Lead", core: true, estimate: 18 }),
      diagnosticQuestion("PIPE-09", "Когда pipeline должен повторить задачу, изменить стратегию, уменьшить объём или эскалировать человеку? Задайте лимиты попыток, детектор одинакового diff, условия quarantine и запрет бесконечного исправления тестов под текущую реализацию."),
      diagnosticQuestion("PIPE-10", "Опишите конкретный Jenkins Pipeline для Java/Spring сервиса с агентом: параметризованное задание, отдельный workspace, checkout, настройка JDK, кэши, проверки, артефакты, approval, деплой и post-actions. Как не вывести секреты в лог и не запустить два конфликтующих задания?", { kind: "Практика", level: "Lead", core: true, estimate: 20 }),
      diagnosticQuestion("PIPE-11", "Как после merge проверить результат в production: canary, feature flag, SLO, бизнес-метрики, автоматический и ручной rollback? Кто наблюдает за изменением и как pipeline узнаёт, что работа завершена не только формально?", { level: "Lead" }),
      diagnosticQuestion("PIPE-12", "Руководство просит доказать эффект парка агентов. Соберите управленческий отчёт по value stream, а не по строкам кода: lead time, очередь ревью, escaped defects, rework, incidents, стоимость, удовлетворённость команды и развитие экспертизы. Как отделить эффект агентов от сезонности и состава задач?", { level: "Lead", estimate: 12 })
    ]
  },
  {
    id: "agent-orchestration",
    order: 21,
    title: "Оркестрация и эксплуатация агентов",
    description: "Финальный блок проверяет координацию нескольких исполнителей, контракты инструментов, ограничение ресурсов, человеческие решения и устойчивость к сбоям.",
    questions: [
      diagnosticQuestion("ORCH-01", "Как декомпозировать большую задачу в DAG независимых работ? Определите границы по домену и контрактам, зависимости, общий инвариант, точки интеграции и критерий, при котором оркестрация дороже последовательной работы.", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("ORCH-02", "Сравните централизованный orchestrator, иерархию supervisor/worker и децентрализованный обмен сообщениями. Где хранится состояние, кто назначает работу и какой вариант проще наблюдать, восстанавливать и аудировать?", { level: "Lead" }),
      diagnosticQuestion("ORCH-03", "Три агента меняют связанные модули одного Java-проекта. Спроектируйте изолированные worktrees/контейнеры, API-контракты, владение файлами, частые интеграционные ветки, разрешение конфликтов и финальную сборку. Как не допустить скрытого изменения чужой задачи?", { kind: "Практика", level: "Lead", estimate: 18 }),
      diagnosticQuestion("ORCH-04", "Как scheduler распределяет модели, токены, GPU, параллельные workers и приоритеты? Добавьте очереди, квоты, fairness, дедлайны, backpressure и стоимость. Почему максимальная параллельность может увеличить общий lead time?", { level: "Lead" }),
      diagnosticQuestion("ORCH-05", "Что должно быть общей памятью агентов и как избежать распространения ошибки? Сравните каноническую спецификацию, проверенные артефакты, event log и свободный общий чат. Как версионируются знания и кто может подтвердить их достоверность?"),
      diagnosticQuestion("ORCH-06", "Спроектируйте безопасные tool/MCP-контракты для агентов: строгие схемы, права, idempotency, dry-run, подтверждение необратимых операций, понятные ошибки, таймауты и аудит. Почему описание инструмента и allowlist имени сервера не являются достаточной границей доверия?", { level: "Lead", core: true, estimate: 10 }),
      diagnosticQuestion("ORCH-07", "Насколько независимы generator и reviewer, если они используют одну модель, один контекст и одну ошибочную спецификацию? Предложите разнесение контекста, разные методы проверки, независимые входы и человеческий контроль критических инвариантов.", { level: "Lead" }),
      diagnosticQuestion("ORCH-08", "Как ограничить петли агентов и взаимные бесконечные обсуждения? Задайте max steps, budget, детектор отсутствия прогресса, cancellation, cleanup, компенсации и эскалацию. Какие решения требуют человека независимо от уверенности модели?", { level: "Lead" }),
      diagnosticQuestion("ORCH-09", "Спроектируйте минимальный оркестратор для трёх агентов: planner, implementer, verifier. Опишите очередь и состояние задач, API/сообщения, хранилище артефактов, sandbox, модели, retry, human approval, метрики, стоимость и сценарий восстановления после падения. Отделите MVP от преждевременной сложности.", { kind: "Практика", level: "Lead", core: true, estimate: 30 }),
      diagnosticQuestion("ORCH-10", "Один агент скомпрометирован через вредоносный issue и пытается отправить исходники наружу, расширить права и изменить проверки другого агента. Опишите предотвращение, обнаружение, остановку всего парка, сохранение доказательств, rotation секретов и безопасное возобновление.", { kind: "Разбор", level: "Lead", estimate: 15 })
    ]
  }
];

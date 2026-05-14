
C:\Users\hp 250 G8>docker version
Client:
 Version:           29.4.2
 API version:       1.54
 Go version:        go1.26.2
 Git commit:        055a478
 Built:             Fri May  1 01:27:10 2026
 OS/Arch:           windows/amd64
 Context:           desktop-linux

Server: Docker Desktop 4.72.0 (225998)
 Engine:
  Version:          29.4.2
  API version:      1.54 (minimum version 1.40)
  Go version:       go1.26.2
  Git commit:       d329809
  Built:            Fri May  1 01:24:36 2026
  OS/Arch:          linux/amd64
  Experimental:     false
 containerd:
  Version:          v2.2.3
  GitCommit:        77c84241c7cbdd9b4eca2591793e3d4f4317c590
 runc:
  Version:          1.3.5
  GitCommit:        v1.3.5-0-g488fc13e
 docker-init:
  Version:          0.19.0
  GitCommit:        de40ad0

C:\Users\hp 250 G8>docker search postgres
NAME                       DESCRIPTION                                     STARS     OFFICIAL
postgres                   The PostgreSQL object-relational database sy…   14901     [OK]
cimg/postgres                                                              9
circleci/postgres          The PostgreSQL object-relational database sy…   35
kasmweb/postgres           Postgres image maintained by Kasm Technologi…   6
elestio/postgres           Postgres, verified and packaged by Elestio      2
ubuntu/postgres            PostgreSQL is an open source object-relation…   44
chainguard/postgres        Build, ship and run secure software with Cha…   1
cleanstart/postgres        Secure by Design, Built for Speed, Hardened …   0
artifacthub/postgres                                                       0
geokrety/postgres          Postgres with postgis + quantile and amqp ex…   0
corpusops/postgres         https://github.com/corpusops/docker-images/     0
rootpublic/postgres                                                        0
dockette/postgres          My PostgreSQL image with tunning and preinst…   1
vulhub/postgres                                                            1
wayofdev/postgres                                                          0
pgrouting/postgres          Postgres Docker images with PostGIS and dep…   0
uselagoon/postgres                                                         0
openeuler/postgres                                                         0
clarinpl/postgres                                                          0
supabase/postgres          Unmodified Postgres with some useful plugins…   75
mosipdev/postgres                                                          0
brimstone/postgres         postgres image with traefik-cert support        0
trainlineeurope/postgres   Extended version of official Postgres https:…   0
blacklabelops/postgres     Postgres Image for Atlassian Applications       4
fredboat/postgres          PostgreSQL 10.0 used in FredBoat's docker-co…   1

C:\Users\hp 250 G8>docker pull postgres
Using default tag: latest
latest: Pulling from library/postgres
Digest: sha256:7e32e9833a6fb1c92c32552794cb6ed569d51b445a54907d35fc112ef39684db
Status: Image is up to date for postgres:latest
docker.io/library/postgres:latest

What's next:
    View a summary of image vulnerabilities and recommendations → docker scout quickview postgres

C:\Users\hp 250 G8>docker run -it node
Unable to find image 'node:latest' locally
latest: Pulling from library/node
e522fcbb872d: Pull complete
9479445867da: Pull complete
a335255d0ec2: Pull complete
547079076124: Pull complete
82a92b93bf71: Pull complete
307f8152a55e: Pull complete
caf6c0a95e34: Pull complete
243d21f3bb5f: Download complete
c958b248e014: Download complete
Digest: sha256:f6f9fae352b319e817eec5efc7721b3f06bc53104f2f800d0f778f3915835804
Status: Downloaded newer image for node:latest
Welcome to Node.js v26.1.0.
Type ".help" for more information.
>
(To exit, press Ctrl+C again or Ctrl+D or type .exit)
C:\Users\hp 250 G8>docker run -it node:alpine
C:\Users\hp 250 G8>v26.1.0.
C:\Users\hp 250 G8>re information.
C:\Users\hp 250 G8>docker ps
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES

C:\Users\hp 250 G8>docker ps -a
CONTAINER ID   IMAGE                             COMMAND                  CREATED              STATUS                      PORTS     NAMES
d83f8abbe66c   node:alpine                       "docker-entrypoint.s…"   About a minute ago   Exited (0) 29 seconds ago             practical_wiles
018ffcac0869   node                              "docker-entrypoint.s…"   17 minutes ago       Exited (0) 2 minutes ago              angry_dewdney
6a1ef949fab8   nginx                             "/docker-entrypoint.…"   20 hours ago         Exited (0) 20 hours ago               gallant_visvesvaraya
dbca7985518e   docker/welcome-to-docker:latest   "/docker-entrypoint.…"   20 hours ago         Exited (0) 20 hours ago               welcome-to-docker

C:\Users\hp 250 G8>docker ps --help
Usage:  docker ps [OPTIONS]

List containers

Aliases:
  docker container ls, docker container list, docker container ps, docker ps

Options:
  -a, --all             Show all containers (default shows just running)
  -f, --filter filter   Filter output based on conditions provided
      --format string   Format output using a custom template:
                        'table':            Print output in table format
                        with column headers (default)
                        'table TEMPLATE':   Print output in table format
                        using the given Go template
                        'json':             Print in JSON format
                        'TEMPLATE':         Print output using the given
                        Go template.
                        Refer to https://docs.docker.com/go/formatting/
                        for more information about formatting output with
                        templates
  -n, --last int        Show n last created containers (includes all
                        states) (default -1)
  -l, --latest          Show the latest created container (includes all
                        states)
      --no-trunc        Don't truncate output
  -q, --quiet           Only display container IDs
  -s, --size            Display total file sizes

C:\Users\hp 250 G8>docker stop d83f8abbe66c
d83f8abbe66c

C:\Users\hp 250 G8>dockep  rm  d83f8abbe66c
"dockep" не является внутренней или внешней
командой, исполняемой программой или пакетным файлом.

C:\Users\hp 250 G8>dockep container  prune
"dockep" не является внутренней или внешней
командой, исполняемой программой или пакетным файлом.

C:\Users\hp 250 G8>docker image ls
                                                                                    i Info →   U  In UseIMAGE                             ID             DISK USAGE   CONTENT SIZE   EXTRA
docker/welcome-to-docker:latest   c4d56c24da4f       22.2MB         6.03MB    U
nginx:latest                      1881968aff6f        240MB         65.8MB    U
node:alpine                       e71ac5e964b9        248MB         62.6MB    U
node:latest                       f6f9fae352b3       1.79GB          459MB    U
postgres:latest                   7e32e9833a6f        649MB          168MB

C:\Users\hp 250 G8>docker rmi  e71ac5e964b9
Error response from daemon: conflict: unable to delete e71ac5e964b9 (must be forced) - image is being used by stopped container d83f8abbe66c

C:\Users\hp 250 G8>docker rmi   7e32e9833a6f
Untagged: postgres:latest
Deleted: sha256:7e32e9833a6fb1c92c32552794cb6ed569d51b445a54907d35fc112ef39684db

C:\Users\hp 250 G8>docker run  -it busybox
Unable to find image 'busybox:latest' locally
latest: Pulling from library/busybox
481282afbc43: Pull complete
aecba0016ef2: Download complete
Digest: sha256:1487d0af5f52b4ba31c7e465126ee2123fe3f2305d638e7827681e7cf6c83d5e
Status: Downloaded newer image for busybox:latest
/ #

C:\Users\hp 250 G8>docker run -d nginx
ab26a5b654fda60454f77f8ed40491d492bf132992dff73eaa338879647ec166

C:\Users\hp 250 G8>docker ps
CONTAINER ID   IMAGE     COMMAND                  CREATED          STATUS          PORTS     NAMES
ab26a5b654fd   nginx     "/docker-entrypoint.…"   16 seconds ago   Up 16 seconds   80/tcp    great_engelbart

C:\Users\hp 250 G8>docker container inspectab26a5b654fd
docker: unknown command: docker container inspectab26a5b654fd

Usage:  docker container

Run 'docker container --help' for more information

C:\Users\hp 250 G8>docker kill ab26a5b654fd
ab26a5b654fd

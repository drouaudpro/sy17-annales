# SY40 · calculs des ateliers, à exécuter dans le dossier classification
# Les ACP descriptives utilisent toutes les lignes. Les tests sont indépendants :
# le centrage, les écarts-types et la projection y sont estimés sur le train.
data(iris)
data(skulls,package="HSAUR")
data(wine,package="rattle")

atelier <- function(X,y,fraction) {
  y <- factor(as.character(y),levels=levels(factor(y)))
  n <- nrow(X)
  a <- prcomp(X, scale.=TRUE)
  set.seed(123)
  idx <- sample(seq_len(n),floor(n*fraction))
  fit <- prcomp(X[idx,],scale.=TRUE)
  z <- scale(X,center=fit$center,scale=fit$scale)
  proj <- predict(fit,X)
  scores <- sapply(c(1,3,5,7,11,15), function(k) {
    sapply(0:ncol(X),function(d){
      xx <- if(d==0) z else proj[,seq_len(d),drop=FALSE]
      set.seed(123)
      p <- class::knn(xx[idx,,drop=FALSE],xx[-idx,,drop=FALSE],y[idx],k=k)
      sum(p==y[-idx])
    })
  })
  list(names=names(X),labels=levels(y),y=as.integer(y)-1,
       xy=unname(a$x[,1:3]),vectors=unname(cor(X,a$x)[,1:3]),
       corr=unname(cor(X)),raw=unname(as.matrix(X)),
       ratio=a$sdev^2/sum(a$sdev^2),train=length(idx),scores=unname(scores))
}
data <- list(Iris=atelier(iris[,1:4],iris$Species,.7),
             Skulls=atelier(skulls[,2:5],skulls$epoch,.7),
             Wine=atelier(wine[,-1],wine$Type,.8))
# Comparaison sur les trois types de vin et les mêmes lignes.
# Utiliser multinom pour trois classes au lieu d'un glm binomial.
set.seed(123)
idx <- sample(seq_len(nrow(wine)),floor(.8*nrow(wine)))
wine$Type <- factor(wine$Type)
fit <- prcomp(wine[idx,-1],scale.=TRUE)
z <- scale(wine[,-1],center=fit$center,scale=fit$scale)
pcs <- predict(fit,wine[,-1])
comparer <- function(x) {
 d <- data.frame(Type=wine$Type,x)
 train <- d[idx,]; test <- d[-idx,]
 set.seed(123)
 pred <- list(
  class::knn(train[,-1],test[,-1],train$Type,k=5),
  predict(nnet::multinom(Type~.,train,trace=FALSE,maxit=500),test),
  predict(rpart::rpart(Type~.,train,method='class'),test,type='class'),
  predict(randomForest::randomForest(Type~.,data=train,ntree=500),test),
  predict(e1071::svm(Type~.,data=train,scale=FALSE),test)
 )
 lapply(pred,function(p) matrix(as.integer(table(factor(p,levels=levels(wine$Type)),test$Type)),3))
}
data$models <- list(comparer(z),comparer(pcs[,1:2]),comparer(pcs[,1:5]))
tree <- rpart::rpart(Type~.,wine[idx,],method="class")
print(tree)
writeLines(paste0("const classData=",jsonlite::toJSON(data,digits=6,auto_unbox=TRUE)), "data.js")
for (d in data[1:3]) print(list(d$labels,d$ratio,d$scores))

# Atelier 7, lecture de summary(glm). Variante pédagogique à deux variables.
w <- subset(wine, Type != 1)
w$Type <- droplevels(w$Type)
set.seed(123)
tr <- w[sample(nrow(w),floor(.8*nrow(w))),]
m <- glm(Type ~ Alcohol + Malic, data=tr, family=binomial())
print(coef(summary(m)),digits=5)
print(exp(coef(m)))
print(predict(m, data.frame(Alcohol=12.6,Malic=2.43),type="response"))
